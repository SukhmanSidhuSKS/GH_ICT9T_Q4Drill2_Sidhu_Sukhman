// Q4 Drill 2

function checkHeatIndex() {
    let temp = document.getElementById("temp").value.toLowerCase();
    let humi = document.getElementById("humidity").value.toLowerCase();

    let heatIndex = temp * 1 + humi * 0.33 - 4; //used google and other resources 

    if (heatIndex <= 27) alert("Comfortable / Cool");
    else if (heatIndex <= 28-32) alert("Warm");
    else if (heatIndex <= 33-37) alert("Hot");
    else if (heatIndex <= 38-41) alert("Very Hot / Caution");
    else if (heatIndex <= 42)alert("Extreme Heat / Danger");
}