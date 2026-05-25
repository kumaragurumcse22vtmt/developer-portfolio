// Terminal Typing Animation Logic
const terminalText = document.getElementById('terminal-text');

const commands = [
    "> Initialize personal_portfolio.exe...",
    "[OK] Identity verified: Kumaraguru M",
    "> Analyzing skill matrix...",
    "[OK] Python, JS, Data Structures loaded.",
    "> System ready. Hello, World!_"
];

let lineIndex = 0;
let charIndex = 0;
let isTyping = true;

function typeTerminal() {
    if (lineIndex < commands.length) {
        if (charIndex === 0) {
            const line = document.createElement('div');
            line.id = `line-${lineIndex}`;
            terminalText.appendChild(line);
        }

        const currentLineElement = document.getElementById(`line-${lineIndex}`);
        const currentCommand = commands[lineIndex];

        if (charIndex < currentCommand.length) {
            currentLineElement.innerHTML += currentCommand.charAt(charIndex);
            charIndex++;
            setTimeout(typeTerminal, Math.random() * 50 + 30); // Random typing speed
        } else {
            // Line finished
            charIndex = 0;
            lineIndex++;
            setTimeout(typeTerminal, 500); // Pause before next line
        }
    } else {
        // Add blinking cursor at the end
        const cursor = document.createElement('span');
        cursor.className = 'cursor';
        document.getElementById(`line-${lineIndex-1}`).appendChild(cursor);
        
        // Remove the hardcoded underscore at the end of the last string
        const lastLine = document.getElementById(`line-${lineIndex-1}`);
        lastLine.innerHTML = lastLine.innerHTML.replace('_<span class="cursor"></span>', '<span class="cursor"></span>');
    }
}

// Start animation when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(typeTerminal, 1000);
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
