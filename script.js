let counter = 0;
let cycles = 0;

function increase() {
    counter++;

    if (counter > 100) {
        cycles++;
        counter = 0;
        updateCycles();
        if (navigator.vibrate) navigator.vibrate(200);
    }

    updateCounter();
}

function decrease() {
    if (counter > 0) {
        counter--;
        updateCounter();
    }
}

function reset() {
    if (confirm("আপনি কি নতুন করে শুরু করতে চান?")) {
        counter = 0;
        cycles = 0;
        updateCounter();
        updateCycles();
    }
}

function updateCounter() {
    const counterEl = document.getElementById("counter");
    counterEl.innerText = counter;
    counterEl.style.transform = "scale(1.1)";
    setTimeout(() => {
        counterEl.style.transform = "scale(1)";
    }, 100);
}

function updateCycles() {
    document.getElementById("cnt").innerText = "Cycles: " + cycles;
}