const player = document.getElementById("player");
const obstacle = document.getElementById("obstacle");
const scoreText = document.getElementById("score");

let score = 0;

document.addEventListener("keydown", function (e) {
  if (e.code === "Space") {
    jump();
  }
});

function jump() {
  if (!player.classList.contains("jump")) {
    player.classList.add("jump");
    setTimeout(() => {
      player.classList.remove("jump");
    }, 500);
  }
}

setInterval(() => {
  let playerBottom = parseInt(
    window.getComputedStyle(player).getPropertyValue("bottom")
  );
  let obstacleLeft = parseInt(
    window.getComputedStyle(obstacle).getPropertyValue("left")
  );

  if (obstacleLeft < 80 && obstacleLeft > 40 && playerBottom < 40) {
    alert("😵 Yutqazding! Score: " + score);
    location.reload();
  }

  score++;
  scoreText.innerText = "Score: " + score;
}, 100);



































































































