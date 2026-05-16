const userInput = document.getElementById('userInput');
const stopWords = ['the', 'is', 'at', 'which', 'on', 'and', 'are', 'a', 'to', 'in', 'an', 'from', 'with', 'by', 'about', 'under', 'over', 'but', 'or', 'as', 'if', 'because','i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them', 'my', 'your', 'our', 'their', 'myself', 'yourself','is', 'am', 'are', 'was', 'were', 'be', 'been', 'have', 'has', 'had', 'do', 'does', 'did', 'can', 'will', 'should','that', 'this', 'these', 'those', 'all', 'any', 'some', 'such', 'no', 'nor', 'not', 'only', 'so', 'very', 'just', 'now', 'then', 'once', 'here', 'there', 'when', 'where', 'why', 'how', 'more', 'most', 'other' ];

userInput.addEventListener('input', () => {
    const text = userInput.value;

    // 1. Lowercasing
    const lowerText = text.toLowerCase();
    document.getElementById('step-lower').innerText = lowerText || "-";

    // 2. Remove Punctuation (using Regex)
    const cleanText = lowerText.replace(/[^\w\s]|_/g, "");
    document.getElementById('step-punct').innerText = cleanText || "-";

    // 3. Tokenization (Split by spaces)
    const tokens = cleanText.split(/\s+/).filter(t => t.length > 0);
    renderTokens('step-tokens', tokens);

    // 4. Stop Word Removal
    const filteredTokens = tokens.filter(t => !stopWords.includes(t));
    renderTokens('step-stop', filteredTokens);
});

// ADD THIS FUNCTION BACK CLEARLY
function goToChallenge() {
    window.location.href = "challenge.html";
}

function renderTokens(elementId, tokens) {
    const container = document.getElementById(elementId);
    container.innerHTML = '';
    tokens.forEach(t => {
        const span = document.createElement('span');
        span.className = 'token';
        span.innerText = t;
        container.appendChild(span);
    });
}