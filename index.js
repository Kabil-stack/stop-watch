let secondslapsed = 0;
let interval = null;
const time = document.getElementById("time");

function padStart(value) {
  return String(value).padStart(2, "0");
}

function settime() {
  const minute = Math.floor(secondslapsed / 60);
  const seconds = secondslapsed % 60;
  time.innerHTML = `${padStart(minute)}:${padStart(seconds)}`;
}

function timer() {
  secondslapsed++;
  settime();
}

function startclock() {
  if (interval) stopclock();
  interval = setInterval(timer, 1000);
}

function stopclock() {
  clearInterval(interval);
}

function resetclock() {
  stopclock();
  secondslapsed = 0;
  settime();
}
