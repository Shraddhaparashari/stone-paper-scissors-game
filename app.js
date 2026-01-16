let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choices");
const msg = document.querySelector("#msg");

let userScorePara = document.querySelector("#user-score");
let compScorePara = document.querySelector("#comp-score");

const genCompChoice = () => {
    const option = ["rock", "paper", "scissor"];
    const rndmIndx = Math.floor(Math.random() * 3);
    return option[rndmIndx];
};

const drawGame = () => {
    console.log("Game was draw");
    msg.innerText = "Game Was Draw 🤝";
    msg.style.backgroundColor = "#003049";
};

const showWinner = (userWin) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText=userScore;
        console.log("You Win!");
        msg.innerText = "You Win 🎉";
        msg.style.backgroundColor = "#31572c";
    } else {
        compScore++;
        compScorePara.innerText=compScore;
        console.log("You Lose");
        msg.innerText = "You Lose 😢";
         msg.style.backgroundColor = "#a4133c";
    }
};

const playGame = (userChoice) => {
    console.log("userChoice =", userChoice);
    const compChoice = genCompChoice();
    console.log("compChoice =", compChoice);

    if (userChoice === compChoice) {
        drawGame();
    } else {
        let userWin = true;

        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            userWin = compChoice === "scissor" ? false : true;
        } else {
            userWin = compChoice === "rock" ? false : true;
        }

        showWinner(userWin);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});
