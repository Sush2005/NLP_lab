// The Dataset
const questions = [
    {
        original: "The Cats are Jumping!",
        lower: "the cats are jumping!",
        noPunct: "the cats are jumping",
        tokens: "the, cats, are, jumping",
        stop: "cats jumping"
    },
    {
        original: "NLP is very Useful.",
        lower: "nlp is very useful.",
        noPunct: "nlp is very useful",
        tokens: "nlp, is, very, useful",
        stop: "nlp useful"
    },
    {
        original: "Python is a Language!",
        lower: "python is a language!",
        noPunct: "python is a language",
        tokens: "python, is, a, language",
        stop: "python language"
    },
    {
        original: "Birds fly in the Sky?",
        lower: "birds fly in the sky?",
        noPunct: "birds fly in the sky",
        tokens: "birds, fly, in, the, sky",
        stop: "birds fly sky"
    },
    {
        original: "Coding is Fun and Easy!",
        lower: "coding is fun and easy!",
        noPunct: "coding is fun and easy",
        tokens: "coding, is, fun, and, easy",
        stop: "coding fun easy"
    }
];

// Pick a random question when the page loads
let currentQ = questions[Math.floor(Math.random() * questions.length)];

// Display the target sentence on the page load
window.onload = () => {
    document.getElementById('target').innerText = `"${currentQ.original}"`;
};

// --- CORE FUNCTIONS ---

function checkAnswer(step) {
    const userInput = document.getElementById(`input-${step}`).value.trim().toLowerCase();
    const feedback = document.getElementById(`feedback-${step}`);
    
    let isCorrect = false;

    if (step === 'lower') isCorrect = (userInput === currentQ.lower);
    else if (step === 'punct') isCorrect = (userInput === currentQ.noPunct);
    else if (step === 'tokens') {
        const cleanedInput = userInput.replace(/\s+/g, '');
        const cleanedAnswer = currentQ.tokens.replace(/\s+/g, '');
        isCorrect = (cleanedInput === cleanedAnswer);
    } 
    else if (step === 'stop') isCorrect = (userInput === currentQ.stop);

    if (isCorrect) {
        feedback.innerText = "✅ Correct! Great job.";
        feedback.className = "feedback-success";
        showPopper("🎉 Excellent! You're becoming a real NLP Detective!", "success");
    } else {
        feedback.innerText = "❌ Try again!";
        feedback.className = "feedback-error";
        showPopper("🔍 Answer is invalid, but you can surely crack it! Try again!", "error");
    }
}

function nextQuestion() {
    // 1. Pick a new random question different from the current one
    let newQ;
    do {
        newQ = questions[Math.floor(Math.random() * questions.length)];
    } while (newQ === currentQ);
    
    currentQ = newQ;
    
    // 2. Update the display text
    document.getElementById('target').innerText = `"${currentQ.original}"`;

    // 3. Clear all input fields and feedback messages
    const steps = ['lower', 'punct', 'tokens', 'stop'];
    steps.forEach(step => {
        const inputField = document.getElementById(`input-${step}`);
        const feedbackField = document.getElementById(`feedback-${step}`);
        
        if(inputField) inputField.value = "";
        if(feedbackField) {
            feedbackField.innerText = "";
            feedbackField.className = "";
        }
    });

    // 4. Notification for the student
    showPopper("New Challenge Loaded! 🕵️‍♂️", "success");
}

function showPopper(message, type) {
    const container = document.getElementById('popper-container');
    if (!container) return; // Safety check

    const popper = document.createElement('div');
    popper.className = `popper ${type}`; 
    popper.innerHTML = `<span>${message}</span>`;
    
    container.appendChild(popper);

    // Remove the element from the DOM after the animation (3 seconds)
    setTimeout(() => {
        popper.remove();
    }, 3000);
} 