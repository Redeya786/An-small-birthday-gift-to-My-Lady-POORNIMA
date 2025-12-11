// Function 1: Confetti Animation (Heart Shaped)
function fireConfetti() {
    confetti({
        particleCount: 150, 
        spread: 180, 
        origin: { y: 0.5 },
        shapes: ['star', 'heart'], 
        colors: ['#a04051', '#e9b3a9', '#ffffff', '#ff0000'] 
    });
}

// Function 2: Secret Message Reveal
function revealMessage() {
    const secretText = document.getElementById('secret-text');
    const revealBtn = document.getElementById('reveal-btn');
    
    if (secretText.classList.contains('blurred')) {
        secretText.classList.remove('blurred');
        secretText.classList.add('revealed');
        
        revealBtn.textContent = "Thank You For Unlocking My Heart! ❤️"; 
        revealBtn.style.backgroundColor = "#5cb85c"; 
        revealBtn.style.color = "white";
    }
}

window.onload = fireConfetti; 
