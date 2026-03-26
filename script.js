const cvs = document.getElementById("jump");
const ctx = cvs.getContext("2d");

let px = 50, py = 150; // Posição do jogador
let vy = 0;            // Velocidade vertical
let gravity = 0.6;     // Força da gravidade
let isJumping = false;
let score = 0;

// Obstáculo
let obsX = 700;
let obsSpeed = 6;

function jump() {
	// Só pula se não estiver no ar
	if (!isJumping) {
		vy = -12;
		isJumping = true;
	}
}

function resetGame() {
	alert("Game Over! Pontuação: " + score);
	score = 0;
	obsX = 700;
	py = 150;
	vy = 0;
	isJumping = false;
	document.getElementById("score").innerText = "Pontuação: 0";
}

function update() {
	// Gravidade
	py += vy;
	vy += gravity;

	// Chão
	if (py >= 150) {
		py = 150;
		isJumping = false;
		vy = 0;
	}

	// Movimento do obstáculo
	obsX -= obsSpeed;
	if (obsX < -30) {
		obsX = 600;
		score++;
		document.getElementById("score").innerText = "Pontuação: " + score;

		// Aumenta dificuldade
		if (score % 5 === 0) obsSpeed += 0.5;
	}

	// Colisão
	if (obsX < px + 25 && obsX + 25 > px && py > 125) {
		resetGame();
	}

	// Limpa tela
	ctx.clearRect(0, 0, cvs.width, cvs.height);

	// Chão
	ctx.fillStyle = "#0000CD";
	ctx.fillRect(0, 175, 600, 25);

	// Jogador
	ctx.fillStyle = "#9370DB";
	ctx.fillRect(px, py, 25, 25);

	// Obstáculo
	ctx.fillStyle = "#C71585";
	ctx.fillRect(obsX, 150, 25, 25);

	requestAnimationFrame(update);
}

// Controles
document.addEventListener("keydown", (e) => {
	if (e.code === "Space" || e.code === "ArrowUp") {
		jump();
	}
});

cvs.addEventListener("mousedown", jump);

// Inicia o jogo
update();