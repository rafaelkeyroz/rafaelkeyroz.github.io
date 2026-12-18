// Shows the current time in João Pessoa (America/Recife)
function updateClock() {
  const clock = document.getElementById("clock");
  clock.textContent = new Date().toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "America/Recife",
  });
}

updateClock();
setInterval(updateClock, 10000);
