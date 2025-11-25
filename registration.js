// Games data
const gamesData = {
    junior: [
        {
            id: 1,
            name: "Red Light, Green Light",
            description: "Freeze when the doll turns around!",
            rules: "Players must reach the finish line while the doll says 'Green Light'. When the doll says 'Red Light' and turns around, players must freeze. Anyone caught moving is eliminated."
        },
        {
            id: 2,
            name: "Dalgona Challenge",
            description: "Carve the shape without breaking it!",
            rules: "Each player gets a honeycomb candy with a shape. Using only provided tools, carve out the shape without breaking it. The candy must remain intact."
        },
        {
            id: 3,
            name: "Tug of War",
            description: "Work together to pull opponents over!",
            rules: "Teams pull on opposite ends of a rope. The team that pulls the other across the center line wins. Strategy and teamwork are essential."
        }
    ],
    senior: [
        {
            id: 4,
            name: "Glass Bridge",
            description: "Choose the right path to cross!",
            rules: "Players must cross a bridge made of glass panels. Some panels are tempered glass (safe), others are normal glass (break). Choose your path carefully."
        },
        {
            id: 5,
            name: "Marbles",
            description: "Win all your opponent's marbles!",
            rules: "Players are paired and each gets 10 marbles. Using various games, try to win all of your opponent's marbles. Be strategic and deceptive."
        },
        {
            id: 6,
            name: "Squid Game",
            description: "The final showdown!",
            rules: "Attackers try to reach the squid's head while defenders protect it. A physical and strategic game combining elements of tag and team combat."
        }
    ]
};

// DOM Elements
const studentClass = document.getElementById('studentClass');
const segmentDisplay = document.getElementById('segmentDisplay');
const gamesContainer = document.getElementById('gamesContainer');
const rulesModal = document.getElementById('rulesModal');
const modalGameTitle = document.getElementById('modalGameTitle');
const modalGameRules = document.getElementById('modalGameRules');
const closeModal = document.querySelector('.close-modal');

let selectedGame = null;

// Detect segment based on class
studentClass.addEventListener('change', function() {
    const classValue = parseInt(this.value);
    const juniorSegment = document.querySelector('.segment.junior');
    const seniorSegment = document.querySelector('.segment.senior');
    
    // Reset
    selectedGame = null;
    gamesContainer.innerHTML = '';
    juniorSegment.classList.add('hidden');
    seniorSegment.classList.add('hidden');
    
    if (classValue >= 6 && classValue <= 8) {
        juniorSegment.classList.remove('hidden');
        loadGames('junior');
    } else if (classValue >= 9 && classValue <= 11) {
        seniorSegment.classList.remove('hidden');
        loadGames('senior');
    }
});

// Load games based on segment
function loadGames(segment) {
    const games = gamesData[segment];
    
    games.forEach(game => {
        const gameCard = document.createElement('div');
        gameCard.className = 'game-card';
        gameCard.innerHTML = `
            <h4>${game.name}</h4>
            <p>${game.description}</p>
            <div class="game-actions">
                <button class="rules-btn" onclick="showRules(${game.id})">View Rules</button>
                <input type="radio" name="selectedGame" value="${game.id}" onchange="selectGame(${game.id})">
            </div>
        `;
        gamesContainer.appendChild(gameCard);
    });
}

// Select game
function selectGame(gameId) {
    selectedGame = gameId;
    
    // Update UI
    document.querySelectorAll('.game-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    event.target.closest('.game-card').classList.add('selected');
}

// Show rules in modal
function showRules(gameId) {
    let game = null;
    
    // Find game in either segment
    Object.values(gamesData).forEach(segment => {
        segment.forEach(g => {
            if (g.id === gameId) {
                game = g;
            }
        });
    });
    
    if (game) {
        modalGameTitle.textContent = game.name;
        modalGameRules.textContent = game.rules;
        rulesModal.style.display = 'block';
    }
}

// Close modal
closeModal.addEventListener('click', () => {
    rulesModal.style.display = 'none';
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === rulesModal) {
        rulesModal.style.display = 'none';
    }
});

// Form validation
document.getElementById('registrationForm').addEventListener('submit', function(e) {
    if (!selectedGame) {
        e.preventDefault();
        alert('Please select a game to participate in!');
        return;
    }
    
    // Add selected game to form data
    const gameInput = document.createElement('input');
    gameInput.type = 'hidden';
    gameInput.name = 'entry.111111111'; // Replace with your Google Form field
    gameInput.value = selectedGame;
    this.appendChild(gameInput);
    
    alert('Registration submitted! Good luck player!');
});