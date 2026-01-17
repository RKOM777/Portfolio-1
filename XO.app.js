let userScore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const gencompChoice = () => {
    const options = ["rock", "paper","scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};

const drawGame = () => {
    msg.innerText = "Game draw . Play again !";
     msg.style.backgroundColor = "#ff6600ff";
}

const shoWinner = (userWin, userChoice, compChoice) => {
    if(userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You Win ! Your ${userChoice} beats your ${compChoice}`;
        msg.style.backgroundColor = "green";
    }else {
        compscore++;
        compScorePara.innerText = compscore;

        msg.innerText = `You Lost ! Your ${compChoice} beats your ${userChoice}`;
         msg.style.backgroundColor = "red";
    }
}

const playGame = (userChoice) => { 
     //Geneate computer choices
     const compChoice = gencompChoice();
      

      if(userChoice === compChoice) {
          drawGame();
      }else {
        let userWin = true;
        if(userChoice === "rock") {
            //scissor , paper
            userWin = compChoice === "paper" ? false : true;
        }else if (userChoice === "paper") {
            // rock , scissor
            userWin = compChoice === "scissor" ? false : true;
        }else {
            //rock , paper 
           userWin=compChoice  === "rock" ? false : true
        }
        shoWinner(userWin);
      }
    };


choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});
