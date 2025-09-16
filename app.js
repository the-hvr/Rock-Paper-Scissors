
let userScore = 0;
let compScore = 0;

let options = document.querySelectorAll(".option-picker");
let showMsg = document.querySelector("#show-msg");
let userMsg = document.querySelector("#user-msg");
let compMsg = document.querySelector("#comp-msg");

let userScoreCount = document.querySelector("#user-score");
let compScoreCount = document.querySelector("#comp-score");

let gentCompChoice = () => {
     let compOptions = ["rock", "paper", "scissors"];
     const rndInd = Math.floor(Math.random() * 3);
     return compOptions[rndInd];
}

const drawGame = () => {
     console.log("match draw");
     showMsg.innerText = "Match Draw";
}

const showWinner = (userWin) => {
     if (userWin) {
          userScore++;
          userScoreCount.innerText = userScore;
          console.log("YOU WIN !");
          showMsg.innerText = "YOU  WIN !";
     } else {
          compScore++;
          compScoreCount.innerText = compScore;
          console.log("YOU LOSE !")
          showMsg.innerText = "YOU  LOSE !";
     }
}

let playGame = (userChoice) => {
     console.log("userChoice = ", userChoice);
     const compChoice = gentCompChoice();
     console.log("compChoice =", compChoice);
     userMsg.innerText = userChoice;
     compMsg.innerText = compChoice;
     if (userChoice === compChoice) {
          drawGame();
     } else {
          let userWin = true;
          if (userChoice === "rock") {
               //paper, scissors
               userWin = compChoice === "paper" ? false : true;
          } else if (userChoice === "paper") {
               //rock, scissors
               userWin = compChoice === "rock" ? true : false;
          } else { //userchoice = scissore
               //rock, paper 
               userWin = compChoice === "rock" ? false : true;
          }
          showWinner(userWin);
     }
}

options.forEach((option) => {
     option.addEventListener("click", () => {
          const userChoice = option.getAttribute("id");
          playGame(userChoice);
     })
});

