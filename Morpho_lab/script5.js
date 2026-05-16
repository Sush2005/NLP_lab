const level5Data = [
    { sentence: "The <span class='highlight'>fast</span> ended at sunset.", options: ["Noun", "Adjective"], correct: "Noun", insight: "NLP Insight: Preceded by 'The', this refers to a period of not eating, not speed." },
    { sentence: "He is a <span class='highlight'>fast</span> runner.", options: ["Noun", "Adjective"], correct: "Adjective", insight: "NLP Insight: Modifies 'runner', describing the quality of the noun." },
    { sentence: "I will <span class='highlight'>present</span> the award now.", options: ["Noun", "Verb"], correct: "Verb", insight: "NLP Insight: Follows 'will', indicating a future action/performance." },
    { sentence: "I bought a <span class='highlight'>present</span> for you.", options: [ "Verb","Noun"], correct: "Noun", insight: "NLP Insight: Follows the article 'a', identifying a physical gift." },
    { sentence: "The water started to <span class='highlight'>level</span> out.", options: ["Noun", "Verb"], correct: "Verb", insight: "NLP Insight: Follows 'to', indicating the action of becoming flat." },
    { sentence: "Use a <span class='highlight'>level</span> to check the shelf.", options: ["Noun", "Verb"], correct: "Noun", insight: "NLP Insight: Preceded by 'a', identifying a specific tool." },
    { sentence: "Don't <span class='highlight'>waste</span> your time.", options: ["Verb","Noun"], correct: "Verb", insight: "NLP Insight: Acts as the main action in a negative command." },
    { sentence: "Put the trash in the <span class='highlight'>waste</span> bin.", options: ["Noun", "Verb"], correct: "Noun", insight: "NLP Insight: Acts as a modifier for 'bin', identifying the type of container." },
    { sentence: "We must <span class='highlight'>record</span> the results.", options: ["Noun", "Verb"], correct: "Verb", insight: "NLP Insight: Follows the modal 'must', indicating the action of documenting." },
    { sentence: "This is a new world <span class='highlight'>record</span>.", options: ["Noun", "Verb"], correct: "Noun", insight: "NLP Insight: Modified by 'world', identifying an achievement/fact." }
];

let currentIndex = 0;
let score = 0;

function startLevel() {
    document.getElementById('instructionOverlay').style.display = 'none';
    init();
}
function prevQuestion() {
    if (currentIndex > 0) {
        currentIndex--;
        init(); // Re-runs the setup for the previous index
    }
}
function init() {
    const data = level5Data[currentIndex];
    const grid = document.getElementById('options-grid');
    
    document.getElementById('sentence-display').innerHTML = data.sentence;
    document.getElementById('prog-text').innerText = `${currentIndex + 1} of 10`;
    
    const progressPercent = ((currentIndex + 1) / 10) * 100;
    document.getElementById('progress-fill').style.width = `${progressPercent}%`;

    grid.innerHTML = '';
    grid.style.display = 'flex';
    document.getElementById('feedback-anchor').innerHTML = '';
    document.getElementById('next-btn').classList.add('hidden');

    data.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = opt;
        btn.onclick = () => handleSelect(opt);
        grid.appendChild(btn);
    });
    const backBtn = document.getElementById('prevBtn');
    if (backBtn) {
        backBtn.style.display = currentIndex > 0 ? 'inline-block' : 'none';
    }
}

function handleSelect(choice) {
    const data = level5Data[currentIndex];
    if(choice === data.correct) {
        score += 10;
        document.getElementById('score').innerText = score;
        document.getElementById('options-grid').style.display = 'none';
        
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 }, colors: ['#6366f1', '#fbbf24'] });

        document.getElementById('feedback-anchor').innerHTML = `
            <div class="feedback-msg">
                <strong>✓ DISAMBIGUATION SUCCESSFUL</strong>
                <p style="margin-top:5px; font-size:0.9rem;">${data.insight}</p>
            </div>
        `;
        document.getElementById('next-btn').classList.remove('hidden');
    } else {
        score = Math.max(0, score - 5);
        document.getElementById('score').innerText = score;
        const box = document.getElementById('sentence-box');
        box.classList.add('shake');
        setTimeout(() => box.classList.remove('shake'), 400);
        alert("Ambiguity Error! Context suggests this is a " + data.correct + ". (-5 Points)");
    }
}

function nextQuestion() {
    currentIndex++;
    if(currentIndex < level5Data.length) {
        init();
    } else {
        finishLab();
    }
}

function finishLab() {
    // Grand Finale Popper
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(interval);
        const particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: Math.random(), y: Math.random() - 0.2 } }));
    }, 250);

    // Inside your finishLab() function in script5.js:
document.querySelector('.task-card').innerHTML = `
    <div style="padding: 20px 0;">
        <div class="badge" style="background:#fef3c7; color:#d97706;">LAB COMPLETE</div>
        <h1 style="font-size: 40px; color: var(--primary);">MORPHOLOGY MASTERED</h1>
        <p>You have decoded all linguistic signals across 5 levels.</p>
        <div style="margin: 30px 0; padding: 30px; border: 3px solid var(--primary); border-radius: 20px; background: #f5f3ff;">
            <p style="margin:0; font-weight:bold; color: var(--text-light);">TOTAL FINAL SCORE</p>
            <span style="font-size: 64px; font-weight: 800; color: var(--text-dark);">${score}</span>
        </div>
        <button class="primary-btn" onclick="window.location.href='Main_Morphology.html'">REBOOT VIRTUAL LAB</button>
    </div>
`;
}