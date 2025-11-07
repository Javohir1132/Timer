let seconds = 0;
let interval;

function updateTimer() {
    let hrs = String(Math.floor(seconds / 3600)).padStart(2, '0');
    let mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
    let secs = String(seconds % 60).padStart(2, '0');
    let timerDiv = document.getElementById('timer');

    timerDiv.textContent = `${hrs}:${mins}:${secs}`;
    timerDiv.classList.add('glow');

    setTimeout(() => timerDiv.classList.remove('glow'), 500);
}

document.getElementById('start').addEventListener('click', () => {
    if (!interval) {
        interval = setInterval(() => {
            seconds++;
            updateTimer();
        }, 1000);
    }
});

document.getElementById('stop').addEventListener('click', () => {
    clearInterval(interval);
    interval = null;
});

document.getElementById('reset').addEventListener('click', () => {
    clearInterval(interval);
    interval = null;
    seconds = 0;
    updateTimer();
});
