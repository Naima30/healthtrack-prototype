function loadUser() {
    let user = localStorage.getItem("user");
    if (!user) {
        window.location.href = "index.html";
    }
    document.getElementById("username").innerText = user;

    // Load saved data
    let water = localStorage.getItem("water");
    let activity = localStorage.getItem("activity");
    let minutes = localStorage.getItem("minutes");

    if (water) {
        document.getElementById("waterResult").innerText =
            "Water Intake: " + water + " glasses";
    }

    if (activity && minutes) {
        document.getElementById("activityResult").innerText =
            "Activity: " + activity + " for " + minutes + " minutes";
    }

    updateSummary();
}

function saveWater() {
    let water = document.getElementById("water").value;
    localStorage.setItem("water", water);
    document.getElementById("waterResult").innerText =
        "Water Intake: " + water + " glasses";
    updateSummary();
}

function saveActivity() {
    let activity = document.getElementById("activity").value;
    let minutes = document.getElementById("minutes").value;

    localStorage.setItem("activity", activity);
    localStorage.setItem("minutes", minutes);

    document.getElementById("activityResult").innerText =
        "Activity: " + activity + " for " + minutes + " minutes";

    updateSummary();
}

function updateSummary() {
    let water = localStorage.getItem("water") || "0";
    let activity = localStorage.getItem("activity") || "No activity";
    let minutes = localStorage.getItem("minutes") || "0";

    document.getElementById("summary").innerText =
        "Summary: " + water + " glasses of water, " +
        activity + " for " + minutes + " minutes.";
}

function logout() {
    localStorage.clear();
    window.location.href = "index.html";
}
