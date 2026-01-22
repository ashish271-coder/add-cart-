let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg =document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");
const genComChoice = () => {
    const options = ["rock", "paper", "scissor"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};

 const drawGame =() =>{
    console.log("GAME IS DRAW");
     msg.innerText ="game was draw";
       msg.style.backgroundColor = "yellow";
 }
 const showWiner = (userWin, userChoice, compChoice) => {
    if(userWin){
       userScore++;
       userScorePara.innerText = userScore;
        msg.innerText =`you win ${userChoice} beat ${compChoice}`;
        msg.style.backgroundColor = "green";
    }
    else{
    compScore++;
    compScorePara.innerText = compScore;
        console.log("you lose!");
         msg.innerText =`you lose! ${compChoice} beat ${userChoice}`;
           msg.style.backgroundColor = "red";
    }
 };
const playGame = (userChoice) => {
    console.log("user choice =", userChoice);

    const compChoice = genComChoice();
    console.log("computer choice =", compChoice);
    
    if(userChoice === compChoice){
        //draw game
        drawGame();
    }
    else {
        let userWin =true;
        if (userChoice ==="rock") {
            //scissor,paper
            userWin = compChoice === "paper" ? false:true;
        }
        else if( userChoice === "paper") {
            userWin =compChoice === "scissor"? false:true;
        }
        else{
            //rock,paper
            userWin = compChoice ==="rock"? false:true;
        }
        showWiner(userWin, userChoice, compChoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});
