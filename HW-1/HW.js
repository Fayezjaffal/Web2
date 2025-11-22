document.getElementById("convertBtn").addEventListener("click", convertKmToMiles);
document.getElementById("clearBtn").addEventListener("click", clearAll);

function convertKmToMiles() {
    let km = document.getElementById("kmInput").value;

    if (km === "" || isNaN(km) || km < 0) {
        document.getElementById("result").textContent = "Please enter a valid positive number.";
        document.getElementById("result").style.color = "red";
        return;
    }

    let miles = km * 0.621371;
    miles = miles.toFixed(4); 

    document.getElementById("result").style.color = "#333";
    document.getElementById("result").textContent = `${km} kilometers = ${miles} miles`;
}

function clearAll() {
    document.getElementById("kmInput").value = "";
    document.getElementById("result").textContent = "";
}
