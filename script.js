const display = document.getElementById("display");
const audioPlayer = document.getElementById("audioPlayer");

function playSound(soundFile) {
    audioPlayer.src = soundFile;
    audioPlayer.currentTime = 0;
    audioPlayer.play();
}

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        display.value = eval(display.value);
    }
    catch {
        display.value = "Error";
    }
}