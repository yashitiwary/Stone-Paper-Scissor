let userScore=0;
let compScore=0;

let choices= document.querySelectorAll(".choice");
const msg=document.querySelector("#msg")

const uScore=document.querySelector('#user')
const cScore=document.querySelector('#comp')

const genCompChoice=()=>{
const options=["rock", "paper", "scissors"];
const randIdx=Math.floor((Math.random()*3));
return options[randIdx];
}

const drawGame=(userChoice)=>{
msg.innerText=`Game was Draw as both are ${userChoice}: Play Again!`
msg.style.backgroundColor="blue"
}

const showWinner=(userWin,userChoice,compChoice)=>{
    if(userWin){
        userScore++;
        uScore.innerText=userScore;
      msg.innerText=`You Won! Your ${userChoice} beats ${compChoice}`;
      msg.style.backgroundColor="green"
    }else{
        compScore++;
        cScore.innerText=compScore;
        msg.innerText=`You Lost! ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor="red"
    }
}


const playGame = (userChoice)=>{
    console.log("User choice: ",userChoice);
    //generate computer choice
    const compChoice=genCompChoice();
    console.log("Comp choice: ",compChoice)

    if(userChoice===compChoice){
        //draw
        drawGame(userChoice);
    }else{
        let userWin=true;
        if(userChoice==="rock"){
            //comp:scissor,paper
           userWin= compChoice==="paper"?false:true;
        }else if(userChoice==="paper"){
            //comp:rock,scissors
            userWin=compChoice==="scissors"?false:true;
        }else//(userChoice==="scissors")
            //comp:rock,paper
            {
                userWin=compChoice==="rock"?false:true;
        }
        showWinner(userWin,userChoice,compChoice);
    }
}


choices.forEach((choice)=>{
    
    choice.addEventListener("click", () =>{
        const userChoice= choice.getAttribute("id");
    playGame(userChoice);
    })
})