let height, firOpt, secOpt;

document.getElementById('heightInput').addEventListener('input', getHeightInput);
document.getElementById('firOpt').addEventListener('change', getFirOpt);
document.getElementById('secOpt').addEventListener('change', getSecOpt);
document.getElementById('resetButton').addEventListener('click', reset);

function getHeightInput(e) {
    height = e.target.value;
    document.getElementById('heightOutput').innerHTML = height;
    showOutput();
    heightConverter();
}

function getFirOpt(e) {
    firOpt = e.target.value;
    document.getElementById('heightName').innerHTML = firOpt + ":";
    document.getElementById('heightInput').placeholder = "Enter " + firOpt + "...";
    heightConverter();
}

function getSecOpt(e) {
    secOpt = e.target.value;
    document.getElementById('convertedHeightName').innerHTML = secOpt + ":";
    heightConverter();
}

function showOutput() {
    document.getElementById('output').style.visibility = 'visible';
    document.getElementById('resetButton').style.visibility = 'visible';
}

function heightConverter() {
    const finalOutput = document.getElementById('finalOutput');
    let result = height;

    // ===== Centimeters =====
    if (firOpt == "Centimeters" && secOpt == "Feet") result = height / 30.48;
    else if (firOpt == "Centimeters" && secOpt == "Meters") result = height / 100;
    else if (firOpt == "Centimeters" && secOpt == "Inches") result = height * 0.3937;
    else if (firOpt == "Centimeters" && secOpt == "Kilometers") result = height / 100000;
    else if (firOpt == "Centimeters" && secOpt == "Miles") result = height / 160934;

    // ===== Meters =====
    else if (firOpt == "Meters" && secOpt == "Feet") result = height * 3.28084;
    else if (firOpt == "Meters" && secOpt == "Centimeters") result = height * 100;
    else if (firOpt == "Meters" && secOpt == "Inches") result = height * 39.37;
    else if (firOpt == "Meters" && secOpt == "Kilometers") result = height / 1000;
    else if (firOpt == "Meters" && secOpt == "Miles") result = height / 1609;

    // ===== Inches =====
    else if (firOpt == "Inches" && secOpt == "Feet") result = height / 12;
    else if (firOpt == "Inches" && secOpt == "Centimeters") result = height * 2.54;
    else if (firOpt == "Inches" && secOpt == "Meters") result = height / 39.37;
    else if (firOpt == "Inches" && secOpt == "Kilometers") result = height / 39370;
    else if (firOpt == "Inches" && secOpt == "Miles") result = height / 63360;

    // ===== Kilometers =====
    else if (firOpt == "Kilometers" && secOpt == "Feet") result = height * 3280.84;
    else if (firOpt == "Kilometers" && secOpt == "Meters") result = height * 1000;
    else if (firOpt == "Kilometers" && secOpt == "Centimeters") result = height * 100000;
    else if (firOpt == "Kilometers" && secOpt == "Inches") result = height * 39370;
    else if (firOpt == "Kilometers" && secOpt == "Miles") result = height / 1.609;

    // ===== Miles =====
    else if (firOpt == "Miles" && secOpt == "Feet") result = height * 5280;
    else if (firOpt == "Miles" && secOpt == "Meters") result = height * 1609.34;
    else if (firOpt == "Miles" && secOpt == "Centimeters") result = height * 160934;
    else if (firOpt == "Miles" && secOpt == "Kilometers") result = height * 1.60934;
    else if (firOpt == "Miles" && secOpt == "Inches") result = height * 63360;

    // ===== Feet =====
    else if (firOpt == "Feet" && secOpt == "Centimeters") result = height * 30.48;
    else if (firOpt == "Feet" && secOpt == "Meters") result = height / 3.28084;
    else if (firOpt == "Feet" && secOpt == "Inches") result = height * 12;
    else if (firOpt == "Feet" && secOpt == "Kilometers") result = height / 3280.84;
    else if (firOpt == "Feet" && secOpt == "Miles") result = height / 5280;

    finalOutput.innerHTML = Number(result).toFixed(2);
}

function reset() {
    document.getElementById('mainForm').reset();
    document.getElementById('output').style.visibility = 'hidden';
    document.getElementById('resetButton').style.visibility = 'hidden';
    document.getElementById('finalOutput').innerHTML = "";
}
