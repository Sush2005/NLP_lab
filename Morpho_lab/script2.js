const level2Data = [
    { word: "WALKED", display: ["W","A","L","K","E","D"], cut: 3, root: "WALK", suffix: "ED", tense: "Past" },
    { word: "PLAYS", display: ["P","L","A","Y","S"], cut: 3, root: "PLAY", suffix: "S", tense: "Present" },
    { word: "GOING", display: ["G","O","I","N","G"], cut: 1, root: "GO", suffix: "ING", tense: "Present" },
    { word: "COOKED", display: ["C","O","O","K","E","D"], cut: 3, root: "COOK", suffix: "ED", tense: "Past" },
    { word: "EATS", display: ["E","A","T","S"], cut: 2, root: "EAT", suffix: "S", tense: "Present" },
    { word: "FIXING", display: ["F","I","X","I","N","G"], cut: 2, root: "FIX", suffix: "ING", tense: "Present" },
    { word: "JUMPED", display: ["J","U","M","P","E","D"], cut: 3, root: "JUMP", suffix: "ED", tense: "Past" },
    { word: "CALLS", display: ["C","A","L","L","S"], cut: 3, root: "CALL", suffix: "S", tense: "Present" },
    { word: "TALKED", display: ["T","A","L","K","E","D"], cut: 3, root: "TALK", suffix: "ED", tense: "Past" },
    { word: "ASKING", display: ["A","S","K","I","N","G"], cut: 2, root: "ASK", suffix: "ING", tense: "Present" },
];

let currentIndex = 0;
let score = 0;
let cutConfirmed = false;
let levelStarted = false;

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
    const data = level2Data[currentIndex];
    const box = document.getElementById('wordBox');
    box.innerHTML = '';
    cutConfirmed = false;
    
    document.getElementById('prog').innerText = `${currentIndex + 1}/10`;
    document.getElementById('resultArea').innerHTML = '';
    document.getElementById('choiceArea').style.display = 'none';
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
    if(!levelStarted || cutConfirmed) return;
    const data = level2Data[currentIndex];
    const units = document.querySelectorAll('.char-unit');

    if(index === data.cut) {
        units[index].style.borderRight = "4px solid #f0ff00";
        units[index].style.color = "#f0ff00";
        document.getElementById('resultArea').innerHTML = "<p style='color:#f0ff00; font-weight:bold;'>⚡ BOUNDARY IDENTIFIED. ANALYZE TENSE FEATURE...</p>";
        document.getElementById('choiceArea').style.display = 'block';
        cutConfirmed = true;
    } else {
        score = Math.max(0, score - 5);
        document.getElementById('score').innerText = score;
        document.getElementById('wordBox').classList.add('shake');
        setTimeout(() => document.getElementById('wordBox').classList.remove('shake'), 400);
        alert("❌ SCANNER ERROR: Temporal mismatch. (-5 Points)");
    }
}

function classify(selectedTense) {
    const data = level2Data[currentIndex];
    if(selectedTense === data.tense) {
        score += 10;
        document.getElementById('score').innerText = score;
        confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 }, colors: ['#00d4ff', '#f0ff00'] });

        document.getElementById('resultArea').innerHTML = `
            <div class="success-msg">⚡ TIME SHIFT DETECTED!</div>
            <div class="morpheme-tag"><b>${data.root}</b><br><small>(Verb Base)</small></div>
            <div class="morpheme-tag"><b>${data.suffix}</b><br><small>(${data.tense} Tense Suffix)</small></div>
            <p style="color:#00d4ff; margin-top:10px;"><i>NLP Insight: Successfully extracted the temporal feature!</i></p>
        `;
        document.getElementById('choiceArea').style.display = 'none';
        document.getElementById('nextBtn').style.display = 'inline-block';
    } else {
        score = Math.max(0, score - 5);
        document.getElementById('score').innerText = score;
        alert("❌ CLASSIFICATION ERROR: The suffix indicates " + data.tense + " tense. (-5 Points)");
    }
}

function nextQuestion() {
    currentIndex++;
    if(currentIndex < level2Data.length) {
        init();
    } else {
        document.querySelector('.lab-container').innerHTML = `
            <div style="padding: 20px 0;">
                <h2 style="color:#f0ff00">LEVEL 2 COMPLETE: TEMPORAL SYNC SUCCESSFUL</h2>
                <h1 style="color:#fff; font-size:3rem;">FINAL SCORE: ${score}</h1>
                <button onclick="window.location.href='level3.html'">PROCEED TO MUTATION LAB →</button>
            </div>
        `;
    }
}