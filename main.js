const rates = {};

const elementUSD = document.querySelector('[data-value="USD"]');
const elementEUR = document.querySelector('[data-value="EUR"]');
const elementGBP = document.querySelector('[data-value="GBP"]');

const inputEl = document.querySelector("#input");
const resultEl = document.querySelector("#result");
const selectEl = document.querySelector("#select");

async function getCurrencies() {
  try {
    const response = await fetch("https://www.cbr-xml-daily.ru/daily_json.js");
    const result = await response.json();

    // Проверяем что данные загрузились и Valute существует
    if (!result || !result.Valute) {
      throw new Error("Данные о валютах не получены");
    }

    /*--------------------------------------------------------------------*/
    const myArray = Array.from(Object.entries(result.Valute));

    myArray.forEach(function (item) {
      select.insertAdjacentHTML(
        "beforeend",
        `<option value="${item[0]}">${item[0]} — ${item[1].Name}</option>`
      );
    });

    rates.USD = result.Valute.USD;
    rates.EUR = result.Valute.EUR;
    rates.GBP = result.Valute.GBP;
    elementUSD.textContent = rates.USD.Value.toFixed(2);
    elementEUR.textContent = rates.EUR.Value.toFixed(2);
    elementGBP.textContent = rates.GBP.Value.toFixed(2);
    if (rates.USD.Value > rates.USD.Previous) {
      elementUSD.classList.add("top");
    } else {
      elementUSD.classList.add("bottom");
    }

    if (rates.EUR.Value > rates.EUR.Previous) {
      elementEUR.classList.add("top");
    } else {
      elementEUR.classList.add("bottom");
    }

    if (rates.GBP.Value > rates.GBP.Previous) {
      elementGBP.classList.add("top");
    } else {
      elementGBP.classList.add("bottom");
    }
    /*----------------------------------------------------------------------*/

    function calculate() {
      const selectedCurrency = selectEl.value; // "USD", "EUR" и т.д.
      const inputValue = parseFloat(inputEl.value) || 0;

      // Проверяем существование выбранной валюты
      if (result.Valute[selectedCurrency]) {
        const currency = result.Valute[selectedCurrency];
        const rate = currency.Value / currency.Nominal;
        resultEl.value = (inputValue / rate).toFixed(2);
      } else {
        resultEl.value = "Валюта не найдена";
      }
    }

    // Добавляем обработчики только после загрузки данных
    inputEl.addEventListener("input", calculate);
    selectEl.addEventListener("change", calculate);

    // Первый расчет
    calculate();
  } catch (error) {
    console.error("Ошибка:", error);
    resultEl.value = "Ошибка загрузки данных";
  }
}

// Запускаем
getCurrencies();


/*-----------------------------------------*/
function changeBackgroundEvery9Seconds(images) {
  let currentIndex = 0;
  const container = document.querySelector(".container");

  // Сохраняем исходные стили положения
  const originalBackgroundStyle = "no-repeat center/cover";

  setInterval(() => {
    // Меняем только путь к картинке, сохраняя все параметры положения
    container.style.background = `url(${images[currentIndex]}) no-repeat center/cover`;

    // Переходим к следующей картинке
    currentIndex = (currentIndex + 1) % images.length;
  }, 10000); // 10000 ms = 5 секунд
}

// Массив с путями к картинкам
const images = [
  "./img/1.jpg",
  "./img/2.jpg",
  "./img/3.jpg",
  "./img/4.jpg",
  "./img/5.jpg",
  "./img/6.jpg",
  "./img/7.jpg",
  "./img/8.jpg",
  "./img/9.jpg",
  "./img/10.jpg",
  "./img/11.jpg",
];

// Запускаем смену фона
changeBackgroundEvery9Seconds(images);

