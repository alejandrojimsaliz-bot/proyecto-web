// --- Juego 1: Adivina el número ---
let numeroSecreto1 = Math.floor(Math.random() * 10) + 1;

function adivina(juego) {
  let numeroUsuario = Number(document.getElementById("numeroUsuario1").value);
  let resultado = document.getElementById("resultado1");

  if (numeroUsuario === numeroSecreto1) {
    resultado.textContent = "¡Correcto! 🎉";
  } else if (numeroUsuario > numeroSecreto1) {
    resultado.textContent = "Demasiado alto 😅";
  } else {
    resultado.textContent = "Demasiado bajo 😅";
  }
}

// --- Juego 2: Tic-Tac-Toe ---
let board = ["", "", "", "", "", "", "", "", ""];
let turno = "X";

function ticTacToe(index) {
  if (board[index] !== "") return;
  board[index] = turno;
  document.getElementsByClassName("cell")[index].textContent = turno;
  if (ganador(board, turno)) {
    document.getElementById("resultadoTic").textContent = turno + " gana 🎉";
    return;
  }
  turno = turno === "X" ? "O" : "X";
}

function ganador(b, t) {
  const combos = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];
  return combos.some(c => c.every(i => b[i] === t));
}

function reiniciarTicTacToe() {
  board = ["", "", "", "", "", "", "", "", ""];
  turno = "X";
  let cells = document.getElementsByClassName("cell");
  for (let c of cells) c.textContent = "";
  document.getElementById("resultadoTic").textContent = "";
}

// Juego 3: Click rápido
let puntaje = 0;
let colores = ["red", "green", "blue", "yellow"];
let tiempo = 3000; // duración del juego 3 segundos
let juegoActivo = false;

function iniciarClickRapido() {
  puntaje = 0;
  document.getElementById("puntaje").textContent = puntaje;
  document.getElementById("resultadoClick").textContent = "";
  juegoActivo = true;
  mostrarBoton();
  setTimeout(finalizarClickRapido, tiempo);
}

function mostrarBoton() {
  if (!juegoActivo) return;
  let btn = document.getElementById("botonColor");
  let color = colores[Math.floor(Math.random() * colores.length)];
  btn.style.backgroundColor = color;
  btn.textContent = color.toUpperCase();
  btn.style.display = "block";
}

function clicColor() {
  if (!juegoActivo) return;
  puntaje++;
  document.getElementById("puntaje").textContent = puntaje;
  mostrarBoton();
}

function finalizarClickRapido() {
  juegoActivo = false;
  document.getElementById("botonColor").style.display = "none";
  document.getElementById("resultadoClick").textContent = "¡Tiempo terminado! Tu puntaje: " + puntaje;
}