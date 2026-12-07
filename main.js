// main.js

// ---- YOUR LISTS ----
// PLACEHOLDERS - REPLACE ALL OF THESE WITH MY OWN BEFORE SUBMITTING
let lists = {
    weather: [
        "placeholder: cloudy morning",
        "placeholder: hot afternoon",
        "placeholder: light rain",
        "placeholder: windy and cold",
        "placeholder: clear night",
        "placeholder: foggy all day"
    ],
    mood: [
        "placeholder: tired",
        "placeholder: okay",
        "placeholder: stressed",
        "placeholder: bored",
        "placeholder: happy",
        "placeholder: anxious"
    ],
    event: [
        "placeholder: was late to class",
        "placeholder: forgot to eat lunch",
        "placeholder: stayed up too late",
        "placeholder: argued with someone",
        "placeholder: did nothing all day",
        "placeholder: missed a deadline"
    ],
    caption: [
        "placeholder: great day today",
        "placeholder: feeling blessed",
        "placeholder: living my best life",
        "placeholder: productive day",
        "placeholder: good vibes only",
        "placeholder: grateful for everything"
    ]
};

// one background color per weather line, in the same order
let weatherColors = [
    "#b8c0c8", // cloudy morning
    "#f2a65a", // hot afternoon
    "#7f97ab", // light rain
    "#a9c6d9", // windy and cold
    "#1f2a44", // clear night
    "#d6d6d6"  // foggy all day
];

// references to elements
let slots = document.querySelectorAll(".slot");
let newDayBtn = document.querySelector("#newDay");
let postBtn = document.querySelector("#post");
let backBtn = document.querySelector("#back");
let dayView = document.querySelector("#dayView");
let controls = document.querySelector("#controls");
let postView = document.querySelector("#postView");
let postContent = document.querySelector(".postContent");
let postLikes = document.querySelector(".postLikes");

// INTERACTION 1 - NEW DAY: fill every unlocked box with a random item
function newDay() {
    slots.forEach(function (slot) {
        if (!slot.classList.contains("locked")) {
            let category = slot.dataset.category;
            let index = randomInt(0, lists[category].length - 1);
            slot.querySelector(".value").innerHTML = lists[category][index];

            // the weather also changes the background color
            if (category == "weather") {
                document.body.style.backgroundColor = weatherColors[index];
            }
        }
    });
}

// INTERACTION 2 - LOCK: click a box to lock or unlock it
slots.forEach(function (slot) {
    slot.addEventListener("click", function () {
        if (slot.classList.contains("locked")) {
            slot.classList.remove("locked");
            slot.querySelector(".status").innerHTML = "click to lock";
        } else {
            slot.classList.add("locked");
            slot.querySelector(".status").innerHTML = "locked";
        }
    });
});

// INTERACTION 3 - POST: show only the locked boxes
function post() {
    let str = "";
    slots.forEach(function (slot) {
        if (slot.classList.contains("locked")) {
            str += `<p>${slot.querySelector(".value").innerHTML}</p>`;
        }
    });
    if (str == "") {
        str = "<p>Nothing to show. Lock something first.</p>";
    }
    postContent.innerHTML = str;
    // random likes, no matter what really happened
    postLikes.innerHTML = "♥ " + randomInt(20, 900) + " likes";

    dayView.classList.add("hidden");
    controls.classList.add("hidden");
    postView.classList.remove("hidden");
    backBtn.focus();
}

// go back from the post to the day
function back() {
    postView.classList.add("hidden");
    dayView.classList.remove("hidden");
    controls.classList.remove("hidden");
    postBtn.focus();
}

// listeners
newDayBtn.addEventListener("click", newDay);
postBtn.addEventListener("click", post);
backBtn.addEventListener("click", back);

// start with a random day when the page loads
newDay();