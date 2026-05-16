const level3Data = [
    { word: "TEACHER", display: ["T","E","A","C","H","E","R"], cut: 4, root: "TEACH", suffix: "ER", type: "Verb to Noun" },
    { word: "QUICKLY", display: ["Q","U","I","C","K","L","Y"], cut: 4, root: "QUICK", suffix: "LY", type: "Adj to Adverb" },
    { word: "SADNESS", display: ["S","A","D","N","E","S","S"], cut: 2, root: "SAD", suffix: "NESS", type: "Adj to Noun" },
    { word: "WRITER", display: ["W","R","I","T","E","R"], cut: 4, root: "WRITE", suffix: "R", type: "Verb to Noun" },
    { word: "SLOWLY", display: ["S","L","O","W","L","Y"], cut: 3, root: "SLOW", suffix: "LY", type: "Adj to Adverb" },
    { word: "ACTOR", display: ["A","C","T","O","R"], cut: 2, root: "ACT", suffix: "OR", type: "Verb to Noun" },
    { word: "KINDNESS", display: ["K","I","N","D","N","E","S","S"], cut: 3, root: "KIND", suffix: "NESS", type: "Adj to Noun" },
    { word: "BAKER", display: ["B","A","K","E","R"], cut: 3, root: "BAKE", suffix: "R", type: "Verb to Noun" },
    { word: "LOUDLY", display: ["L","O","U","D","L","Y"], cut: 3, root: "LOUD", suffix: "LY", type: "Adj to Adverb" },
    { word: "BRIGHTNESS", display: ["B","R","I","G","H","T","N","E","S","S"], cut: 5, root: "BRIGHT", suffix: "NESS", type: "Adj to Noun" },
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
    const data = level3Data[currentIndex];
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
    const data = level3Data[currentIndex];
    const units = document.querySelectorAll('.char-unit');

    if(index === data.cut) {
        units[index].style.borderRight = "4px solid white";
        units[index].style.color = "white";
        document.getElementById('resultArea').innerHTML = "<p style='color:#fff'>🧬 SEQUENCE CUT SUCCESSFUL. ANALYZE MUTATION TYPE...</p>";
        document.getElementById('choiceArea').style.display = 'block';
        cutConfirmed = true;
    } else {
        score = Math.max(0, score - 5);
        document.getElementById('score').innerText = score;
        document.getElementById('wordBox').classList.add('shake');
        setTimeout(() => document.getElementById('wordBox').classList.remove('shake'), 400);
        alert("❌ BOUNDARY ERROR: Derivational mismatch. (-5 Points)");
    }
}

function classify(selectedType) {
    const data = level3Data[currentIndex];
    if(selectedType === data.type) {
        score += 10;
        document.getElementById('score').innerText = score;
        confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 }, colors: ['#39ff14', '#ffffff'] });

        document.getElementById('resultArea').innerHTML = `
            <div class="success-msg">☣️ MUTATION STABILIZED!</div>
            <div class="morpheme-tag"><b>${data.root}</b><br><small>(Base Root)</small></div>
            <div class="morpheme-tag"><b>${data.suffix}</b><br><small>(Derivation)</small></div>
            <p><i>NLP Insight: Successfully tracked category shift from ${data.type}!</i></p>
        `;
        document.getElementById('choiceArea').style.display = 'none';
        document.getElementById('nextBtn').style.display = 'inline-block';
    } else {
        score = Math.max(0, score - 5);
        document.getElementById('score').innerText = score;
        alert("❌ ANALYSIS FAILURE: This suffix results in a " + data.type + " mutation. (-5 Points)");
    }
}

function nextQuestion() {
    currentIndex++;
    if(currentIndex < level3Data.length) {
        init();
    } else {
        document.querySelector('.lab-container').innerHTML = `
            <div style="padding: 20px 0;">
                <h2 style="color:#39ff14">LEVEL 3 COMPLETE: DATA MUTATION MAPPED</h2>
                <h1 style="color:#fff; font-size:3rem;">FINAL SCORE: ${score}</h1>
                <button onclick="window.location.href='level4.html'">PROCEED TO FEATURE MAPPING →</button>
            </div>
        `;
    }
}