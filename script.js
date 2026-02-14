const sosButton = document.getElementById("sosBtn");
const siren = document.getElementById("siren");
const locationStatus = document.getElementById("locationStatus");
const fakeCallBtn = document.getElementById("fakeCallBtn");

// SOS BUTTON
sosButton.addEventListener("click", function () {

    // Immediate feedback
    siren.loop = true;
    siren.play();

    if (navigator.vibrate) {
        navigator.vibrate([500, 300, 500, 300, 500]);
    }

    flashScreen();

    // Check internet
    if (navigator.onLine) {
        onlineEmergencyMode();
    } else {
        offlineEmergencyMode();
    }
});

// ONLINE MODE
function onlineEmergencyMode() {

    locationStatus.innerHTML = "Online Mode Activated...";

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            function (position) {

                const lat = position.coords.latitude;
                const lon = position.coords.longitude;

                const mapsLink = `https://maps.google.com/?q=${lat},${lon}`;

                locationStatus.innerHTML =
                    `Live Location: <a href="${mapsLink}" target="_blank">Open Map</a>`;

                window.open(mapsLink, "_blank");

                // Ready for:
                // Firebase database integration
                // Twilio SMS integration
                // WhatsApp API

            },
            function () {
                locationStatus.innerHTML = "Location permission denied.";
            }
        );
    }
}

// OFFLINE MODE
function offlineEmergencyMode() {

    locationStatus.innerHTML =
        "Offline Mode Activated. Calling Emergency.";

    window.location.href = "tel:100"; // Police India

}

// Fake Call
fakeCallBtn.addEventListener("click", function () {
    alert("Incoming Call from Police 🚔");
});

// Flash Effect
function flashScreen() {
    document.body.classList.add("flash");

    setTimeout(() => {
        document.body.classList.remove("flash");
    }, 5000);
}
