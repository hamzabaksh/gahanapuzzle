// ====================================
// GAHANA PUZZLE - LEVEL MAP
// ====================================

const worlds = [

    "Identify Pattern",
    "Complete Pattern",
    "Number Puzzle",
    "Odd One Out"

];

const worldNames = [

    "Cloud Valley",
    "Puzzle Island",
    "Number Kingdom",
    "Mystery Land"

];


// Saved Progress

let unlockedLevel = 1;

let savedStars = {};

let currentWorld = 0;


// Load Progress

function loadProgress() {

    unlockedLevel = Number(
        localStorage.getItem("unlockedLevel")
    ) || 1;

    savedStars = JSON.parse(
        localStorage.getItem("levelStars")
    ) || {};

    let selectedLevel = Number(
        localStorage.getItem("selectedLevel")
    ) || unlockedLevel;

    currentWorld = Math.floor(
        (selectedLevel - 1) / 5
    );

    currentWorld = Math.max(
        0, Math.min(currentWorld, 3)
    );

    displayLevels();
}


// ====================================
// DISPLAY LEVELS
// ====================================

function displayLevels() {

    const map = document.getElementById("levelMap");

    map.innerHTML = "";

    document.getElementById("message").textContent = "";

    let start = currentWorld * 5 + 1;

    let end = start + 4;

    let completed = 0;

    let worldStars = 0;


    // World Progress

    for (let i = start; i <= end; i++) {

        if (savedStars[i]) {

            completed++;

            worldStars += savedStars[i];
        }
    }


    // World Title

    document.getElementById("worldName").textContent =
        worldNames[currentWorld];

    document.getElementById("levelInfo").innerHTML = `

        <span class="mode-name">
            ${worlds[currentWorld]}
        </span>

        <span class="world-info">
            Levels ${start}–${end}
        </span>

        <span class="world-progress">
            ${completed}/5 Completed
            &nbsp; | &nbsp;
            ⭐ ${worldStars}/15
        </span>

    `;

    document.getElementById("worldNumber").textContent =
        (currentWorld + 1) + " / 4";


    // Create Islands

    for (let i = start; i <= end; i++) {

        let island = document.createElement("div");

        island.className = "island";

        let status = "";

        let label = i;

        let starDisplay = "";

        let currentLabel = "";


        // Locked Level

        if (i > unlockedLevel) {

            status = "locked";

            label = `
                <span>${i}</span>
                <small>🔒</small>
            `;

        }


        // Completed Level

        else if (savedStars[i]) {

            status = "completed";

            starDisplay =
                "⭐".repeat(savedStars[i]) +
                "☆".repeat(3 - savedStars[i]);

        }


        // Current Level

        else if (i === unlockedLevel) {

            status = "current-level";

            currentLabel = `
                <div class="current-label">
                    PLAY
                </div>
            `;
        }


        // Island Design

        island.innerHTML = `

            ${currentLabel}

            <button class="level ${status}"
                    onclick="openLevel(${i})">

                ${label}

            </button>

            <div class="grass">

                <span class="flower left-flower">
                    🌼
                </span>

                <span class="flower right-flower">
                    🌼
                </span>

            </div>

            <div class="rock"></div>

            <div class="level-stars">

                ${starDisplay}

            </div>

        `;

        map.appendChild(island);
    }


    // Navigation Buttons

    document.getElementById("previous").disabled =
        currentWorld === 0;

    document.getElementById("next").disabled =
        currentWorld === 3;

    updateStars();
}


// ====================================
// OPEN LEVEL
// ====================================

function openLevel(level) {

    if (level > unlockedLevel) {

        const message =
            document.getElementById("message");

        message.textContent =
            "🔒 Complete Level " +
            (level - 1) +
            " to unlock this level!";

        message.classList.remove("shake");

        void message.offsetWidth;

        message.classList.add("shake");

        return;
    }

    localStorage.setItem(
        "selectedLevel",
        level
    );

    window.location.href = "game.html";
}


// ====================================
// NEXT WORLD
// ====================================

function nextWorld() {

    if (currentWorld < 3) {

        currentWorld++;

        displayLevels();
    }
}


// ====================================
// PREVIOUS WORLD
// ====================================

function previousWorld() {

    if (currentWorld > 0) {

        currentWorld--;

        displayLevels();
    }
}


// ====================================
// TOTAL STARS
// ====================================

function updateStars() {

    let total = 0;

    for (let key in savedStars) {

        total += savedStars[key];
    }

    document.getElementById("totalStars").textContent =
        total;
}


// Refresh saved progress

window.addEventListener("pageshow", loadProgress);