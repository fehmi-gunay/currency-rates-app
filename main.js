const input = document.querySelector("#inputValue");
const firstSelect = document.querySelector("#firstSelect");
const secondSelect = document.querySelector("#secondSelect");
const output = document.querySelector("#outputValue");
const button = document.querySelector("#convert");
const message = document.querySelector("#message");

const currency = new Currency();

addEventListeners();

function addEventListeners() {
    button.addEventListener("click", convert);
}

function convert() {
    message.textContent = "";
    const value = Number(input.value.trim());
    if (isNaN(value) || value <= 0) {
        output.value = "";
        message.textContent = "Lütfen geçerli bir değer giriniz!";
        return;
    }
    const firstSelection = firstSelect.options[firstSelect.selectedIndex].textContent;
    const secondSelection = secondSelect.options[secondSelect.selectedIndex].textContent;

    currency.exchange(value, firstSelection, secondSelection)
        .then((result) => output.value = result.toFixed(3))
        .catch((err) => {
            output.value = "";
            message.textContent = err.message;
        })
}

