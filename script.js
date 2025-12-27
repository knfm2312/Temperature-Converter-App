const solve = document.getElementById('solv');
const convertToFahrenheit = document.getElementById('fahr');
const convertToCelsius = document.getElementById('cel');
const result = document.getElementById('result');

function celToFar(value) {
    return (value * 1.8) + 32;
}

function farToCel(value) {
    return (value - 32) * (5 / 9);
}

solve.onclick = function() {
    let value = document.getElementById("inpt").value.trim();
    if (value === "") {
        result.innerText = "Please enter a value.";
        return;
    }

    value = Number(value);
    if (isNaN(value)) {
        result.innerText = "Invalid number!";
        return;
    }

    if (convertToFahrenheit.checked) {
        result.innerText = `${celToFar(value).toFixed(2)} °F`;
    } else if (convertToCelsius.checked) {
        result.innerText = `${farToCel(value).toFixed(2)} °C`;
    } else {
        result.innerText = "Select a conversion type.";
    }
};
