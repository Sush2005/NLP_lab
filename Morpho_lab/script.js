const level1Data = [
    { word: "TREES", display: ["T","R","E","E","S"], cuts: [3], segments: ["TREE", "S"], labels: ["Root", "Suffix"] },
    { word: "UNHAPPINESS", display: ["U","N","H","A","P","P","I","N","E","S","S"], cuts: [1, 6], segments: ["UN", "HAPPY", "NESS"], labels: ["Prefix", "Root", "Suffix"] },
    { word: "DISAGREEMENT", display: ["D","I","S","A","G","R","E","E","M","E","N","T"], cuts: [2, 7], segments: ["DIS", "AGREE", "MENT"], labels: ["Prefix", "Root", "Suffix"] },
    { word: "REPLAYED", display: ["R","E","P","L","A","Y","E","D"], cuts: [1, 5], segments: ["RE", "PLAY", "ED"], labels: ["Prefix", "Root", "Suffix"] },
    { word: "BOOKS", display: ["B","O","O","K","S"], cuts: [3], segments: ["BOOK", "S"], labels: ["Root", "Suffix"] },
    { word: "PREHEATING", display: ["P","R","E","H","E","A","T","I","N","G"], cuts: [2, 6], segments: ["PRE", "HEAT", "ING"], labels: ["Prefix", "Root", "Suffix"] },
    { word: "REWRITING", display: ["R","E","W","R","I","T","I","N","G"], cuts: [1, 5], segments: ["RE", "WRITE", "ING"], labels: ["Prefix", "Root", "Suffix"] },
    { word: "DOGS", display: ["D","O","G","S"], cuts: [2], segments: ["DOG", "S"], labels: ["Root", "Suffix"] },
    { word: "DISLIKING", display: ["D","I","S","L","I","K","I","N","G"], cuts: [2, 5], segments: ["DIS", "LIKE", "ING"], labels: ["Prefix", "Root", "Suffix"] },
    { word: "UNLUCKY", display: ["U","N","L","U","C","K","Y"], cuts: [1, 5], segments: ["UN", "LUCK", "Y"], labels: ["Prefix", "Root", "Suffix"] }
];

let currentIndex = 0;
let score = 0;
let levelStarted = false;
let foundCuts = [];

function startLevel() {
    document.getElementById('instructionOverlay').style.display = 'none';
    levelStarted = true;
    init();
}
function prevQuestion() {
    if (currentIndex > 0) {
        currentIndex--;
        init(); // Re-runs the setup for the previous index
    }
}

function init() {
    const data = level1Data[currentIndex];
    const box = document.getElementById('wordBox');
    box.innerHTML = '';
    foundCuts = [];
    
    document.getElementById('prog').innerText = `${currentIndex + 1}/10`;
    document.getElementById('resultArea').innerHTML = '';
    document.getElementById('nextBtn').style.display = 'none';

    data.display.forEach((char, i) => {
        const span = document.createElement('span');
        span.className = 'char-unit';
        span.innerText = char;
        span.onclick = () => makeCut(i);
        box.appendChild(span);
    });
    const backBtn = document.getElementById('prevBtn');
    if (backBtn) {
        backBtn.style.display = currentIndex > 0 ? 'inline-block' : 'none';
    }
}

function makeCut(index) {
    if (!levelStarted) return;
    const data = level1Data[currentIndex];
    const charUnits = document.querySelectorAll('.char-unit');
    
    if(data.cuts.includes(index)) {
        if(!foundCuts.includes(index)) {
            foundCuts.push(index);
            charUnits[index].style.borderRight = "4px solid #f0ff00";
            charUnits[index].style.color = "#f0ff00";
        }

        if(foundCuts.length === data.cuts.length) {
            score += 10;
            updateScoreDisplay();
            triggerPopper();
            
            // This is where your requested HTML is added!
            document.getElementById('resultArea').innerHTML = `
                <div class="success-msg">🎯 DATA DECODED!</div>
                <div style="display:flex; justify-content:center; gap:10px; margin-top:15px;">
                    ${data.segments.map((s, i) => `
                        <div class="morpheme-tag">
                            <b>${s}</b><br><small>(${data.labels[i]})</small>
                        </div>
                    `).join('')}
                </div>
                <p style="margin-top:15px;">
        <i>NLP Insight: The machine identifies 
        '${data.segments.length === 3 ? data.segments[1] : data.segments[0]}' 
        as the Lemma.</i>
    </p>
            `;
            
            document.getElementById('nextBtn').style.display = 'inline-block';
            charUnits.forEach(u => u.style.pointerEvents = 'none');
        }
    } else {
        if (foundCuts.length < data.cuts.length) {
            score = Math.max(0, score - 5);
            updateScoreDisplay();
            alert("❌ SCANNER ERROR: Coordination mismatch. (-5 Points)");
        }
    }
}
function updateScoreDisplay() {
    document.getElementById('score').innerText = score;
}

function triggerPopper() {
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
}

function nextQuestion() {
    currentIndex++;
    if(currentIndex < level1Data.length) {
        init();
    } else {
        document.querySelector('.lab-container').innerHTML = `
            <h2>MISSION ACCOMPLISHED</h2>
            <h1 style="color:#00ffcc">FINAL SCORE: ${score}</h1>
            <button onclick="window.location.href='level2.html'">PROCEED TO LEVEL 2</button>
        `;
    }
}

window.onload = () => { /* Instruction overlay is visible by default */ };