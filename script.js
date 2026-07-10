// ===== ELEMENTS =====
const home = document.getElementById("home");
const game = document.getElementById("game");
const ending = document.getElementById("ending");
const savedPage = document.getElementById("saved");

const storyBox = document.getElementById("storyBox");
const choicesDiv = document.getElementById("choices");
const finalStory = document.getElementById("finalStory");
const savedList = document.getElementById("savedList");

// ===== STATE =====
let category = "";
let step = 0;
let story = "";
let typingTimer = null;

// ===== STORY DATA =====
const intros = {
crime: "You arrive at a silent crime scene in the middle of the night.",
horror: "You step into an abandoned place where whispers follow you.",
scifi: "You intercept a classified signal from an unknown source.",
psych: "You begin noticing strange distortions in your reality."
};

const storyLines = {
crime: "Clues begin connecting and hidden motives surface.",
horror: "A dark presence reacts to your choice.",
scifi: "Unknown technology shifts the situation.",
psych: "Reality bends in unsettling ways."
};

const decisions = [
["Investigate immediately", "Observe surroundings"],
["Trust someone", "Doubt everyone"],
["Enter dangerous area", "Stay cautious"],
["Take mysterious evidence", "Ignore evidence"],
["Reveal findings", "Hide findings"],
["Act boldly", "Wait patiently"],
["Confront truth", "Avoid truth"],
["Protect others", "Protect yourself"],
["Risk everything", "Play safe"],
["Reveal secret", "Keep secret"]
];

// ===== START GAME =====
function startGame(cat) {
    category = cat;
    step = 0;
    story = intros[cat] + " ";

    home.classList.add("hidden");
    savedPage.classList.add("hidden");
    ending.classList.add("hidden");
    game.classList.remove("hidden");

    typeStory(story);
    showChoices();
}

// ===== TYPING EFFECT =====
function typeStory(text) {
    if (typingTimer) clearInterval(typingTimer);
    storyBox.innerText = "";

    let i = 0;
    typingTimer = setInterval(() => {
        storyBox.innerText += text.charAt(i);
        i++;
        if (i >= text.length) clearInterval(typingTimer);
    }, 20);
}

// ===== SHOW CHOICES =====
function showChoices() {
    choicesDiv.innerHTML = "";

    if (step >= decisions.length) {
        setTimeout(showEnding, 400);
        return;
    }

    decisions[step].forEach(choice => {
        const btn = document.createElement("button");
        btn.innerText = choice;
        btn.onclick = () => applyDecision(choice);
        choicesDiv.appendChild(btn);
    });
}

// ===== BUILD STORY =====
function applyDecision(choice) {
    story += " You chose to " + choice.toLowerCase() + ". ";
    story += storyLines[category] + " ";
    story += "The tension rises and consequences unfold. ";

    step++;
    typeStory(story);
    showChoices();
}

// ===== ENDING =====
function showEnding() {
    game.classList.add("hidden");
    ending.classList.remove("hidden");
    finalStory.innerText = story;
}

// ===== SAVE STORY =====
function saveStory() {
    if (!story || story.length < 10) {
        alert("No story to save!");
        return;
    }

    let stories = JSON.parse(localStorage.getItem("stories") || "[]");

    stories.push({
        category: category,
        story: story,
        time: new Date().toLocaleString()
    });

    localStorage.setItem("stories", JSON.stringify(stories));

    alert("Story saved successfully!");
}

// ===== VIEW SAVED STORIES =====
function viewSaved() {
    home.classList.add("hidden");
    game.classList.add("hidden");
    ending.classList.add("hidden");
    savedPage.classList.remove("hidden");

    savedList.innerHTML = "";

    let raw = JSON.parse(localStorage.getItem("stories") || "[]");

    // 🔥 FIX: normalize old string stories → object format
    let stories = raw.map(item => {
        if (typeof item === "string") {
            return {
                category: "Story",
                story: item
            };
        }
        return item;
    });

    if (stories.length === 0) {
        savedList.innerHTML = "<p>No saved stories yet.</p>";
        return;
    }

    stories.forEach(item => {
        const container = document.createElement("div");
        container.className = "savedCard";

        const title = document.createElement("h3");
        title.textContent = item.category.toUpperCase();

        const preview = document.createElement("p");
        const shortText = item.story.slice(0, 150) + "...";
        preview.textContent = shortText;

        const btn = document.createElement("button");
        btn.textContent = "Read More";

        let expanded = false;

        btn.onclick = () => {
            if (!expanded) {
                preview.textContent = item.story;
                btn.textContent = "Show Less";
                expanded = true;
            } else {
                preview.textContent = shortText;
                btn.textContent = "Read More";
                expanded = false;
            }
        };

        container.appendChild(title);
        container.appendChild(preview);
        container.appendChild(btn);
        savedList.appendChild(container);
    });
}
// ===== RESTART =====
function restart() {
    home.classList.remove("hidden");
    game.classList.add("hidden");
    ending.classList.add("hidden");
    savedPage.classList.add("hidden");
}