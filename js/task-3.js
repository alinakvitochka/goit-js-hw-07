const inputElement = document.querySelector('#name-input');
const outputEl = document.querySelector('#name-output');

inputElement.addEventListener('input', (event) => {
    const inputText = inputElement.value.trim()
    inputElement.value = inputText
    outputEl.textContent = inputText.length > 0 ? inputText : "Anonymous";
});