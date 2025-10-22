window.addEventListener("load", CheckInternetConnection);

function CheckInternetConnection() {
    const statusText = document.getElementById("statusText");
    const ipAddressText = document.getElementById("ipAddressText");
    const networkStrengthText = document.getElementById("networkStrengthText");

    // ✅ 'textContent' (not textcontent)
    statusText.textContent = "Checking...";

    if (navigator.onLine) {
        // ✅ Proper fetch syntax and arrow function
        fetch("https://api.ipify.org?format=json")
            .then(response => response.json())
            .then(data => {
               ipAddressText.textContent = data.ip;
                statusText.textContent = "Connected ✅";
                // ✅ Check if the browser supports 'navigator.connection'
                const connection = navigator.connection;
                const networkStrength = connection ? connection.downlink + " Mbps" : "Unknown";
                networkStrengthText.textContent = networkStrength;
            })
            .catch(() => {
                statusText.textContent = "Disconnected ❌";
                ipaddressText.textContent = "-";
                networkStrengthText.textContent = "-";
            });
    } else {
        statusText.textContent = "Disconnected ❌";
        ipaddressText.textContent = "-";
        networkStrengthText.textContent = "-";
    }
}
