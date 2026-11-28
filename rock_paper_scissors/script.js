const computerhands = ["rock", "paper", "scissors"];
let display=document.getElementById("display");

const shoot=(hand)=>{
    let RandNo=Math.floor(Math.random()*3);
    let computerhand=computerhands[RandNo];
    
    if (hand===computerhand){
        display.innerHTML="Draw";
    }else if 
    (hand === "rock" && (computerhand === "scissors")||
     hand === "paper" && (computerhand === "rock")||
     hand === "scissors" && (computerhand === "paper")
    ){
        display.innerHTML="You win!";
    }else{
        display.innerHTML="Computer wins!";
    }
}