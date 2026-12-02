function getComputerChoice(){
    
    let number = Math.floor(Math.random() * 10 + 1);
    console.log(number);

    let randomNumber = Math.floor(Math.sqrt(number));
    console.log(randomNumber);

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

console.log(getHumanChoice());