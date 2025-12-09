const screen = document.getElementById("screen");

function addValue(value) {
    screen.innerText += value;
}

function clearScreen() {
    screen.innerText = "";
}

function deleteLast() {
    screen.innerText = screen.innerText.slice(0, -1);
}

function calculate() {
    try {
        screen.innerText = eval(screen.innerText);
    } catch {
        screen.innerText = "Error";
    }
}
