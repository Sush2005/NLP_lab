const level4Data = [
    { 
        template: "The chef is {{gap}} the secret sauce for the guests.", 
        options: [ "tasted","tasting", "tastes"], 
        correct: "tasting", 
        insight: "Present Continuous: The auxiliary 'is' matches the singular 'Chef' and requires '-ing'." 
    },
    { 
        start: "The chef cooked a magnificent meal, ", 
        options: ["it was delicious", "he was delicious", "they was delicious"], 
        correct: "it was delicious", 
        insight: "Coreference: The pronoun 'it' refers back to the neuter noun 'meal', not the chef." 
    },
    { 
        template: "Neither of the boxes {{gap}} enough space for the books.", 
        options: [ "have", "having","has"], 
        correct: "has", 
        insight: "Singular Agreement: 'Neither' is a singular distributor and requires the singular verb 'has'." 
    },
    { 
        start: "The heavy rain flooded the streets, ", 
        options: [ "they caused traffic", "it caused traffic","she caused traffic"], 
        correct: "it caused traffic", 
        insight: "Feature Mapping: 'Rain' is an uncountable neuter noun, mapping to the pronoun 'it'." 
    },
    { 
        template: "The children {{gap}} hide and seek in the garden yesterday.", 
        options: ["play", "played", "playing"], 
        correct: "played", 
        insight: "Temporal Sync: The time marker 'yesterday' forces the verb into the past tense form." 
    },
    { 
        start: "The scientist published her research, ", 
        options: ["she is famous now", "he is famous now", "it is famous now"], 
        correct: "she is famous now", 
        insight: "Gender Agreement: The possessive 'her' confirms the subject is feminine." 
    },
    { 
        template: "The team {{gap}} celebrating their victory right now.", 
        options: [ "are", "is","were"], 
        correct: "is", 
        insight: "Collective Noun: In this context, 'Team' acts as a single unit, requiring singular 'is'." 
    },
    { 
        start: "The sun rose early today, ", 
        options: [ "he looked beautiful", "it looked beautiful","she looked beautiful"], 
        correct: "it looked beautiful", 
        insight: "Neutral Mapping: In English, celestial bodies are typically mapped to the neuter 'it'." 
    },
    { 
        template: "If I {{gap}} a bird, I would fly to the mountains.", 
        options: ["were", "was", "am"], 
        correct: "were", 
        insight: "Subjunctive Mood: For hypothetical 'if' clauses, 'were' is used regardless of the subject." 
    },
    { 
        start: "The students submitted the project, ", 
        options: [ "he did a great job", "it did a great job","they did a great job"], 
        correct: "they did a great job", 
        insight: "Number Mapping: The plural 'students' requires the plural pronoun 'they' for agreement." 
    }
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
    const data = level4Data[currentIndex];
    const grid = document.getElementById('options-grid');
    const sentenceBox = document.getElementById('sentence-box');
    
    // HYBRID LOGIC: Check if it's a middle gap or end completion
    if (data.template) {
        const parts = data.template.split("{{gap}}");
        sentenceBox.innerHTML = `<p><span>${parts[0]}</span><span id="target-gap" class="target-gap">. . .</span><span>${parts[1]}</span></p>`;
    } else {
        sentenceBox.innerHTML = `<p><span>${data.start}</span><span id="target-gap" class="target-gap">. . .</span></p>`;
    }

    document.getElementById('prog-text').innerText = `${currentIndex + 1} of 10`;
    const progressPercent = ((currentIndex + 1) / 10) * 100;
    document.getElementById('progress-fill').style.width = `${progressPercent}%`;

    grid.innerHTML = '';
    grid.style.display = 'grid';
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
    const data = level4Data[currentIndex];
    if(choice === data.correct) {
        score += 10;
        document.getElementById('score').innerText = score;
        document.getElementById('target-gap').innerText = choice;
        document.getElementById('options-grid').style.display = 'none';
        
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });

        document.getElementById('feedback-anchor').innerHTML = `
            <div class="feedback-msg">
                <strong>✓ FEATURE MAPPING SUCCESSFUL</strong>
                <p>${data.insight}</p>
            </div>
        `;
        document.getElementById('next-btn').classList.remove('hidden');
    } else {
        score = Math.max(0, score - 5);
        document.getElementById('score').innerText = score;
        document.getElementById('sentence-box').classList.add('shake');
        setTimeout(() => document.getElementById('sentence-box').classList.remove('shake'), 400);
        alert("Morphological Mismatch: The features do not align! (-5 Points)");
    }
}

function nextQuestion() {
    currentIndex++;
    if(currentIndex < level4Data.length) {
        init(); 
    } else {
        document.querySelector('.task-card').innerHTML = `
            <div style="text-align:center; padding: 20px 0;">
                <h1 style="color:#4f46e5; font-size: 2.5rem;">MISSION SUCCESS</h1>
                <p>System synchronized. You have mastered morphological dependencies.</p>
                <div style="font-size: 2rem; font-weight: 800; margin: 30px 0;">FINAL SCORE: ${score}</div>
                <button class="primary-btn" onclick="window.location.href='level5.html'">PROCEED TO DISAMBIGUATION →</button>
            </div>
        `;
    }
}