// Initialize Stockfish
const engine = new Worker('https://cdn.jsdelivr.net/gh/niklasf/stockfish.js/stockfish.js');
let game = new Chess();
let board = null;
let isAIvsAI = true;

// Difficulty levels
const skillMap = { 'Easy':2, 'Medium':5, 'Hard':10, 'PRO 🔥':18 };
function setSkill(level) {
  engine.postMessage('setoption name Skill Level value ' + skillMap[level]);
}

// Initialize Chessboard
document.addEventListener('DOMContentLoaded', () => {
  board = Chessboard('board', {
    draggable: false,
    position: 'start'
  });
});

// AI Move function
function aiMove(){
  if(!isAIvsAI) return;
  const fen = game.fen();
  engine.postMessage('position fen ' + fen);
  engine.postMessage('go depth 15');
}

// Engine message handler
engine.onmessage = (event) => {
  const line = event.data;
  if(line.startsWith('bestmove')){
    const move = line.split(' ')[1];
    if(move && game.move({from: move.slice(0,2), to: move.slice(2,4)})){
      board.position(game.fen());
      setTimeout(aiMove, 800); // 800ms delay between moves
    }
  }
};

// Start AI vs AI loop
if(isAIvsAI) aiMove();
