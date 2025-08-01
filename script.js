const text = document.getElementById("text");

const totalTime = 7500; // total cycle: 7.5 seconds
const breatheTime = (totalTime / 5) * 2; // Inhale: 3s
const holdTime = totalTime / 5;          // Hold: 1.5s
const exhaleTime = breatheTime;          // Exhale: 3s

function breatheAnimation() {
  text.innerText = "Breathe In... ";
  setTimeout(() => {
    text.innerText = "Hold... ";
    setTimeout(() => {
      text.innerText = "Breathe Out... ";
    }, holdTime);
  }, breatheTime);
}

breatheAnimation();
setInterval(breatheAnimation, totalTime);
