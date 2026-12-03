function getComputerChoice(){
    
    let number = Math.floor(Math.random() * 10 + 1);
    //console.log(number);

    let randomNumber = Math.floor(Math.sqrt(number));
    //console.log(randomNumber);

    switch(randomNumber){
        case 1:
            return "rock";
        
        case 2:
            return "paper";
            
        case 3:
            return "scissors";    
    }

}

//console.log(getComputerChoice());

function getHumanChoice(){
    let choice = prompt("Enter your choice:");
    return choice;
}

//console.log(getHumanChoice());



// const humanChoice = getHumanChoice();
// console.log(`Your choice is: ${humanChoice}`);

// const computerChoice = getComputerChoice();
// console.log(`Computer choice is: ${computerChoice}`);

// playRound(humanChoice,computerChoice);

function playGame(){
    let humanScore = 0, computerScore = 0;

    function playRound(humanChoice,computerChoice){
        humanChoice = humanChoice.toLowerCase();

        if(humanChoice === "paper" && computerChoice === "rock"){
            console.log("You win! Paper beats Rock.");
            humanScore++;
            console.log("The score is: "+ humanScore + " (You) || " + computerScore + " (Computer)");
        }

        if(humanChoice === "rock" && computerChoice === "scissors"){
            console.log("You win! Rock beats Scissors.");
            humanScore++;
            console.log("The score is: "+ humanScore + " (You) || " + computerScore + " (Computer)");
        }

        if(humanChoice === "scissors" && computerChoice === "paper"){
            console.log("You win! Scissors beat paper.");
            humanScore++;
            console.log("The score is: "+ humanScore + " (You) || " + computerScore + " (Computer)");
        }

        
        if(humanChoice === "rock" && computerChoice === "paper"){
            console.log("You lose! Paper beats Rock.");
            computerScore++;
            console.log("The score is: "+ humanScore + " (You) || " + computerScore + " (Computer)");
        }

        if(humanChoice === "scissors" && computerChoice === "rock"){
            console.log("You lose! Rock beats Scissors.");
            computerScore++;
            console.log("The score is: "+ humanScore + " (You) || " + computerScore + " (Computer)");
        }

        if(humanChoice === "paper" && computerChoice === "scissors"){
            console.log("You lose! Scissors beat paper.");
            computerScore++;
            console.log("The score is: "+ humanScore + " (You) || " + computerScore + " (Computer)");
        }

        if(humanChoice === computerChoice){
            console.log("Draw!");
            console.log("The score is: "+ humanScore + " (You) || " + computerScore + " (Computer)");
        }

    }

    for(i=0;i<5;i++){
        const humanChoice =  getHumanChoice();
        console.log(`Your choice is: ${humanChoice}`);
        const computerChoice = getComputerChoice();
        console.log(`Computer choice is: ${computerChoice}`);
        playRound(humanChoice,computerChoice);
        console.log("Round " + (i+1) +" finished.");
        console.log("\n");
    }

    if(humanScore > computerScore){ console.log("You Win buddy! Nice game you got there.")}
    else if(computerScore > humanScore){ console.log("You lose to the machine, try and get him back next time.")}
    else {console.log("Draw! You guys are on par.")}

}

playGame();