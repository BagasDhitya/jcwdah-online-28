type Choice = "rock" | "paper" | "scissor";
type GameResult = "Win" | "Lose" | "Draw";

function playRockPaperScissor(playerChoice: Choice): GameResult {
  const choices: Choice[] = ["rock", "paper", "scissor"];

  // ambil index secara acak lalu tentukan pilihan komputer
  const randomIndex = Math.floor(Math.random() * choices.length);
  const computerChoice = choices[randomIndex];

  // Kembalikan Draw jika pilihan pemain dan komputer sama
  if (playerChoice === computerChoice) {
    return "Draw";
  }

  // Cek satu per satu kondisi menang agar mudah dipahami
  // Menggunakan if, karena masing masing adalah statement tunggal yang tidak bisa terkait satu sama lain
  if (playerChoice === "rock" && computerChoice === "scissor") {
    return "Win";
  }

  if (playerChoice === "paper" && computerChoice === "rock") {
    return "Win";
  }

  if (playerChoice === "scissor" && computerChoice === "paper") {
    return "Win";
  }

  // Jika tidak ada kondisi menang yang terpenuhi berarti kalah
  return "Lose";
}

const resultRock = playRockPaperScissor("rock");
const resultPaper = playRockPaperScissor("paper");
const resultScissor = playRockPaperScissor("scissor");

console.log("Player pilih rock -> Hasil: ", resultRock);
console.log("Player pilih paper -> Hasil: ", resultPaper);
console.log("Player pilih scissor -> Hasil: ", resultScissor);
