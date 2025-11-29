
// TIMER 1 — точний (countdown через час)
const end1 = Date.now() + 60 * 60 * 1000;

function updateTimer1() {
  const now = Date.now();
  let diff = end1 - now;

  if (diff < 0) diff = 0;

  const min = Math.floor(diff / 60000);
  document.getElementById("time1").textContent = min + " хв";

  if (min === 30) alert("Залишилось менше половини часу!");

  if (diff > 0) requestAnimationFrame(updateTimer1);
}
updateTimer1();


// TIMER 2 — точний і плавний (мілісекунди)
let end2;
let running = false;

document.getElementById("start2").onclick = () => {
  if (running) return;
  running = true;

  document.getElementById("start2").disabled = true;
  document.getElementById("anim").style.display = "none";

  end2 = Date.now() + 30000;
  runTimer2();
};

function runTimer2() {
  const now = Date.now();
  let diff = end2 - now;

  if (diff < 0) diff = 0;

  document.getElementById("time2").textContent = (diff / 1000).toFixed(3) + " c";

  if (diff <= 10000) {
    document.getElementById("anim").style.display = "block";
  }

  if (diff === 0) {
    running = false;
    document.getElementById("start2").disabled = false;
    document.getElementById("anim").style.display = "none";
    return;
  }

  requestAnimationFrame(runTimer2);
}
