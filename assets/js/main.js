// main.js

// lists
let lists = {
    weather: ["Gray all day, never rained", "Cold enough to see your breath", "A random 75° day in December", "Light rain on the commute",
        "So windy the door slams", "Clear, cold night sky", "Sun in your eyes while driving", "Foggy windshield in the morning"],
    place: ["In my car in the parking garage", "In class on campus", "In bed on my phone", "At the library", "At the gym"],
    mood: ["Tired but fine", "Stressed about deadlines", "Bored out of my mind", "Actually pretty good",
        "Anxious for no reason", "Unmotivated", "Burnt out"],
    event: ["Ate lunch in the car", "Scrolled for an hour instead of working", "Started an assignment the day it was due",
        "Sat in traffic forever", "Skipped the gym again", "Fell asleep with my phone in my hand", "Rewrote the same caption ten times"],
    caption: ["Locked in this week", "Grateful for the little things", "Main character energy", "Productive day, no complaints",
        "Romanticizing my life", "Good vibes only", "Living my best life", "Soft life era"]
};

// weather colors and effects
let weatherColors = ["#808080", "#00C3D0", "#FF8D28", "#00C0E8", "#00C8B3", "#6155F5", "#FFCC00", "#C0C0C0"];
let weatherEffects = ["clouds", "fog", "sun", "rain", "wind", "stars", "sun", "fog"];

// class, count, min and max speed
let effects = {
    clouds: ["cloud", 7, 40, 80],
    fog: ["fogBand", 5, 50, 90],
    sun: ["sun", 1, 4, 4],
    rain: ["drop", 70, 0.6, 1.2],
    wind: ["gust", 25, 2, 4],
    stars: ["star", 80, 2, 5]
};

// heart icon (Lucide)
let heartIcon = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`;

// elements
let slots = document.querySelectorAll(".slot");
let newDayBtn = document.querySelector("#newDay");
let postBtn = document.querySelector("#post");
let backBtn = document.querySelector("#back");
let revealBtn = document.querySelector("#reveal");
let notice = document.querySelector("#notice");
let newPost = document.querySelector(".newPost");
let hiddenParts = document.querySelector(".hiddenParts");
let feed = document.querySelector(".feed");
let flash = document.querySelector("#flash");
let thumb = document.querySelector("#thumb");

// counters
let dayCount = 0;
let realShared = 0;
let realTotal = 0;
let likes = 0;
let counter;

// clock
function updateClock() {
    document.querySelector("#clock").innerHTML = new Date().toLocaleString("en-US", { hour: "numeric", minute: "2-digit" });
}
updateClock();
setInterval(updateClock, 30000);

// play an animation once
function playOnce(element, className, time) {
    element.classList.add(className);
    let timer = setInterval(function () {
        element.classList.remove(className);
        clearInterval(timer);
    }, time);
}

// weather
function setWeather(index) {
    document.body.style.backgroundColor = weatherColors[index];
    document.body.style.setProperty("--tint", weatherColors[index]);

    let fx = effects[weatherEffects[index]];
    let str = "";
    for (let i = 0; i < fx[1]; i++) {
        str += `<div class="${fx[0]}" style="--x:${randomInt(0, 100)}%; --y:${randomInt(0, 100)}%; animation-duration:${randomNumber(fx[2], fx[3])}s; animation-delay:-${randomNumber(0, fx[3])}s;"></div>`;
    }
    document.querySelector("#weatherFx").innerHTML = str;
}

// switch screens
function showScreen(show, hide) {
    document.querySelectorAll(show).forEach(function (element) {
        element.classList.remove("hidden");
    });
    document.querySelectorAll(hide).forEach(function (element) {
        element.classList.add("hidden");
    });
    document.querySelector("#screen").scrollTop = 0;
}

// new day
function newDay() {
    notice.innerHTML = "";
    let changed = 0;

    slots.forEach(function (slot) {
        if (!slot.classList.contains("locked")) {
            changed++;
            let category = slot.dataset.category;

            // no repeats
            let index = randomInt(0, lists[category].length - 1);
            while (index == slot.dataset.index) {
                index = randomInt(0, lists[category].length - 1);
            }
            slot.dataset.index = index;

            slot.classList.add("changing");
            let timer = setInterval(function () {
                slot.querySelector(".value").innerHTML = lists[category][index];
                if (category == "weather") {
                    setWeather(index);
                }
                slot.classList.remove("changing");
                clearInterval(timer);
            }, 100);
        }
    });

    if (changed == 0) {
        notice.innerHTML = "Everything is locked. Unlock a box to change it.";
    } else {
        dayCount++;
        document.querySelector("#dateLine").innerHTML = "Day " + dayCount;
    }
}

// lock
slots.forEach(function (slot) {
    slot.addEventListener("click", function () {
        notice.innerHTML = "";
        if (slot.classList.contains("locked")) {
            slot.classList.remove("locked");
            slot.querySelector(".status").innerHTML = "click to lock";
        } else {
            slot.classList.add("locked");
            slot.querySelector(".status").innerHTML = "locked";
        }
    });
});

// post
function post() {
    let shown = "";
    let hidden = "";
    let sharedNow = 0;
    let hiddenNow = 0;

    slots.forEach(function (slot) {
        let value = slot.querySelector(".value").innerHTML;
        let isReal = slot.dataset.category != "caption";

        if (slot.classList.contains("locked")) {
            shown += `<p>${value}</p>`;
            if (isReal) {
                sharedNow++;
            }
        } else {
            hidden += `<p><span class="label">${slot.querySelector(".label").innerHTML}</span><span class="crossed">${value}</span></p>`;
            if (isReal) {
                hiddenNow++;
            }
        }
    });

    if (shown == "") {
        notice.innerHTML = "Lock at least one box before you post.";
        return;
    }
    notice.innerHTML = "";

    // move the last post to earlier
    if (newPost.innerHTML != "") {
        clearInterval(counter);
        newPost.querySelector(".likesCount").innerHTML = likes;
        feed.innerHTML = newPost.innerHTML + feed.innerHTML;
        document.querySelector(".earlierTitle").classList.remove("hidden");
    }

    // bonus likes for hiding
    let bonus = 0;
    for (let i = 0; i < hiddenNow; i++) {
        bonus += randomInt(100, 200);
    }
    likes = randomInt(20, 80) + bonus;
    if (bonus > 0) {
        hidden += `<p class="reward">Hiding these got you +${bonus} likes.</p>`;
    } else {
        hidden += `<p class="reward">You hid nothing real, so you got no bonus likes.</p>`;
    }

    // realness meter
    realShared += sharedNow;
    realTotal += 4;
    let percent = Math.round((realShared / realTotal) * 100);
    document.querySelector("#meterValue").innerHTML = percent + "%";
    document.querySelector("#meterFill").style.width = percent + "%";

    let hearts = "";
    for (let i = 0; i < 8; i++) {
        hearts += `<span class="heart" style="left:${randomInt(5, 85)}%; top:${randomInt(5, 70)}%; animation-delay:${i * 0.08}s;">${heartIcon}</span>`;
    }

    newPost.innerHTML = `<div class="postCard">
            <div class="postUser"><span class="avatar"></span>@you<span class="postTime">Day ${dayCount}</span><span class="newBadge">New</span></div>
            ${shown}
            <div class="postLikes">${heartIcon}<span class="likesCount">0</span>&nbsp;likes</div>
            ${hearts}
        </div>`;

    // count the likes up
    let likesCount = newPost.querySelector(".likesCount");
    let count = 0;
    counter = setInterval(function () {
        count += Math.ceil(likes / 30);
        if (count >= likes) {
            count = likes;
            clearInterval(counter);
        }
        likesCount.innerHTML = count;
    }, 30);

    playOnce(flash, "flashOn", 600);
    hiddenParts.innerHTML = hidden;
    hiddenParts.classList.add("hidden");
    revealBtn.innerHTML = "Reveal";
    showScreen("#postView, #feedControls", "#dayView, #controls");
    revealBtn.focus();
}

// reveal
function reveal() {
    if (hiddenParts.classList.contains("hidden")) {
        hiddenParts.classList.remove("hidden");
        revealBtn.innerHTML = "Hide";
    } else {
        hiddenParts.classList.add("hidden");
        revealBtn.innerHTML = "Reveal";
    }
}

// new day from the feed
function back() {
    slots.forEach(function (slot) {
        slot.classList.remove("locked");
        slot.querySelector(".status").innerHTML = "click to lock";
    });
    newDay();
    showScreen("#dayView, #controls", "#postView, #feedControls");
    newDayBtn.focus();
}

// thumb tap
document.querySelectorAll("button").forEach(function (button) {
    button.addEventListener("click", function () {
        playOnce(thumb, "tap", 500);
    });
});

// listeners
newDayBtn.addEventListener("click", newDay);
postBtn.addEventListener("click", post);
revealBtn.addEventListener("click", reveal);
backBtn.addEventListener("click", back);

// start
newDay();