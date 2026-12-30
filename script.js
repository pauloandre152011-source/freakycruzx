
const player = document.getElementById("player");
const game = document.getElementById("game");
const world = document.getElementById("world");

let x = 50;
let y = 0;

let velocidadeY = 0;
let pulando = false;

const gravidade = 0.7;
const forcaPulo = 13;
const velocidade = 5;
const larguraMundo = 2400;

const teclas = {};

document.addEventListener("keydown", function(event) {
    teclas[event.key] = true;

    if (["ArrowRight", "ArrowLeft", " "].includes(event.key)) {
        event.preventDefault();
    }

    if (event.code === "Space" && !pulando) {
        velocidadeY = forcaPulo;
        pulando = true;
    }
});

document.addEventListener("keyup", function(event) {
    teclas[event.key] = false;
});

function atualizar() {

    // Movimento horizontal
    if (teclas["ArrowRight"]) x += velocidade;
    if (teclas["ArrowLeft"]) x -= velocidade;

    x = Math.max(0, Math.min(x, larguraMundo - 48));

    // Pulo e gravidade
    y += velocidadeY;
    velocidadeY -= gravidade;

    if (y <= 0) {
        y = 0;
        velocidadeY = 0;
        pulando = false;
    }

    // Posição do personagem
    player.style.left = x + "px";
    player.style.bottom = y + "px";

    // Câmera acompanha o personagem
    let cameraX = x - game.clientWidth / 2 + 24;

    cameraX = Math.max(
        0,
        Math.min(cameraX, larguraMundo - game.clientWidth)
    );

    world.style.left = -cameraX + "px";

    requestAnimationFrame(atualizar);
}

atualizar();
