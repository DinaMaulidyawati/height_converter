let height, firOpt, secOpt;

document.getElementById('heightInput').addEventListener('input', getHeight);
document.getElementById('firOpt').addEventListener('change', getFirOpt);
document.getElementById('secOpt').addEventListener('change', getSecOpt);
document.getElementById('swapButton').addEventListener('click', swapUnits);
document.getElementById('resetButton').addEventListener('click', reset);

function getHeight(e) {
    height = e.target.value;
    document.getElementById('heightOutput').innerHTML = height;
    showOutput();
    convert();
}

function getFirOpt(e) {
    firOpt = e.target.value;
    document.getElementById('heightName').innerHTML = firOpt + ":";
    convert();
}

function getSecOpt(e) {
    secOpt = e.target.value;
    document.getElementById('convertedHeightName').innerHTML = secOpt + ":";
    convert();
}

function showOutput() {
    document.getElementById('output').style.visibility = 'visible';
    document.getElementById('resetButton').style.visibility = 'visible';
}

function swapUnits() {
    if (!firOpt || !secOpt || firOpt === "Select" || secOpt === "Select") return;

    let temp = firOpt;
    firOpt = secOpt;
    secOpt = temp;

    document.getElementById('firOpt').value = firOpt;
    document.getElementById('secOpt').value = secOpt;

    document.getElementById('heightName').innerHTML = firOpt + ":";
    document.getElementById('convertedHeightName').innerHTML = secOpt + ":";

    convert();
}

function convert() {
    if (!height || !firOpt || !secOpt) return;

    let result = height;

    // --- Centimeters ---
    if (firOpt === "Centimeters" && secOpt === "Feet") result = height / 30.48;
    else if (firOpt === "Centimeters" && secOpt === "Meters") result = height / 100;

    // --- Feet ---
    else if (firOpt === "Feet" && secOpt === "Centimeters") result = height * 30.48;
    else if (firOpt === "Feet" && secOpt === "Meters") result = height / 3.28084;

    // --- Meters ---
    else if (firOpt === "Meters" && secOpt === "Feet") result = height * 3.28084;
    else if (firOpt === "Meters" && secOpt === "Centimeters") result = height * 100;

    document.getElementById('finalOutput').innerHTML =
        Number(result).toFixed(2);
}

function reset() {
    document.getElementById('mainForm').reset();
    document.getElementById('output').style.visibility = 'hidden';
    document.getElementById('resetButton').style.visibility = 'hidden';
    document.getElementById('finalOutput').innerHTML = "";
}
