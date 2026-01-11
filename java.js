let humanScore = 0;
let computerScore = 0;

function getComputerChoice(){
    let str = "";
    let choice = Math.floor(Math.random() * (101));
    if (choice <= 33) {
        str="rock"
    }else if (choice > 33 && choice <= 66){
        str="paper"
    }
    else{
        str="scissors";
    }
    return str;
}


function getHumanChoice(){
    let answer = prompt("Choose rock, paper, or scissors");
    let lower = answer.toLowerCase();
    while (true){
    if (lower === "rock" || lower === "paper" || lower === "scissors") {
        return lower;
    }else{
        answer = prompt("Choose rock, paper, or scissors");
        lower = answer.toLowerCase(); 
    }
}
}
function playRound(x,y){
    console.log(x);
    console.log(y);
    if (x===y){
        return "tie";
    }
    else if(x==="rock"&& y==="scissors"){
        return humanScore=humanScore+1;
    }
   else if(x==="rock"&& y==="paper"){
        return computerScore=computerScore+1;
    }
       else if(x==="scissors"&& y==="paper"){
        return humanScore=humanScore+1;
    }
       else if(x==="scissors"&& y==="rock"){
        return computerScore=computerScore+1;
    }
       else if(x==="paper"&& y==="rock"){
        return humanScore=humanScore+1;
    }
       else if(x==="paper"&& y==="scissors"){
        return computerScore=computerScore+1;
    }
}

function playGame(){
    for (let i = 0; i < 5; i++) {
        playRound(getHumanChoice(),getComputerChoice());
}
if (humanScore==computerScore){
        return "Tie";
    }

else if(humanScore>computerScore){
        return "Humans Win!";
    }
else{
    return "Computers Win!";
}

}
console.log(humanScore);
console.log(computerScore);
console.log(playGame());
console.log(humanScore);
console.log(computerScore);
/*

    Creat an empty strinf
    Create a random number between 1-100
    If the random number is below 34 
        Set string to rock
    Else if the random number is between 34-66 
        Set string to paper
    Otherwise
        Ser string to scissors
    Return string at the end
    */