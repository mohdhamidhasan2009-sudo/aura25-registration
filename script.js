// Junior & Senior event lists
const juniorEvents = [
    {name: "Red Light Green Light", info: "Players move only when allowed. Move during red, you're out."},
    {name: "Honeycomb", info: "Carve the shape without breaking the cookie."},
    {name: "Marbles", info: "Win by guessing or strategizing to collect marbles."}
];

const seniorEvents = [
    {name: "Glass Bridge", info: "Choose steps wisely to cross the bridge safely."},
    {name: "Tug of War", info: "Team strategy & timing decides survival."},
    {name: "Trivia Showdown", info: "Answer fast—incorrect answers eliminate you."}
];

const classSelect = document.getElementById("class");
const eventSection = document.getElementById("eventSection");
const gamesContainer = document.getElementById("gamesContainer");

// Show correct events based on class
classSelect.addEventListener("change", () => {
    const classVal = classSelect.value;
    if (!classVal) {
        eventSection.classList.add("hidden");
        return;
    }

    eventSection.classList.remove("hidden");
    gamesContainer.innerHTML = "";

    const events = (classVal >= 6 && classVal <= 8) ? juniorEvents : seniorEvents;

    events.forEach(event => {
        gamesContainer.innerHTML += `
        <div class="card">
            <input type="radio" name="game" value="${event.name}" required />
            <span>${event.name}</span>
            <button type="button" class="view-btn" onclick="alert('${event.info}')">View</button>
        </div>`;
    });
});

// Submit placeholder
document.getElementById("regForm").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Registration Submitted Successfully!");
});