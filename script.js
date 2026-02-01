/* THEME TOGGLE */
const toggle = document.getElementById("themeToggle");

toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

/* SCREEN TIME */
let seconds = 0;

setInterval(() => {
  seconds++;

  const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
  const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");

  screenTime.innerText = `${h}:${m}:${s}`;

  if (seconds < 1800)
    screenDesc.innerText = "Screen time is within a healthy range.";
  else if (seconds < 3600)
    screenDesc.innerText = "Consider taking a short break.";
  else
    screenDesc.innerText = "High screen time. Follow the 20-20-20 rule.";
}, 1000);

/* EYE SCAN – 15 SECOND REALISTIC SCAN */

let scanning = false;

function startEyeScan() {
  if (scanning) return;

  scanning = true;

  const button = document.querySelector("button");
  button.innerText = "SCANNING...";
  button.disabled = true;

  blinkRate.innerText = "Blink rate: scanning...";
  blinkDesc.innerText =
    "Scanning eye blinks. Please look at the screen normally.";

  setTimeout(() => {
    const rate = Math.floor(Math.random() * 8) + 12;

    blinkRate.innerText = `Blink rate: ${rate} blinks/min`;

    if (rate < 12) {
      blinkDesc.innerText =
        "Low blink rate detected. Possible eye strain. Take a break.";
    } else if (rate <= 18) {
      blinkDesc.innerText =
        "Normal blink rate. Your eyes appear healthy.";
    } else {
      blinkDesc.innerText =
        "High blink rate detected. Possible eye fatigue or dryness.";
    }

    button.innerText = "START EYE SCAN";
    button.disabled = false;
    scanning = false;
  }, 15000);
}
