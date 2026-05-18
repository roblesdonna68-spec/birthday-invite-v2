const ball = document.getElementById("ball");
const envelopeContainer = document.getElementById("envelope-container");
const envelope = document.getElementById("envelope");
const popup = document.getElementById("invite-popup");

ball.addEventListener("click", () => {

  // Move ball
  ball.style.transform =
    "translate(900px, -180px) rotate(1080deg)";

  // Celebration after kick
  setTimeout(() => {

    confetti({
      particleCount: 200,
      spread: 100,
      origin: { y: 0.6 }
    });

    // Show envelope
    envelopeContainer.style.visibility = "visible";

  }, 3000);

});

envelope.addEventListener("click", () => {

  popup.style.display = "flex";

});