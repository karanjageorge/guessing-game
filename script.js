//generate a random number between 1 & 100
let secretNumber = Math.floor(Math.random () * 100);


//initialize the number of tries
let tries = 0;

//getting reference to HTML elements
const guessInput = document.getElementById("guessInput");
const checkBtn = document.getElementById("checkBtn");
const message = document.getElementById("message");
const trials = document.getElementById("trials");
const restartBtn = document.getElementById("restartBtn");

//check button click event 

checkBtn.addEventListener("click",
    function() {
        const userGuess = Number(guessInput.value);
        tries++;

        //validate input
        if(!userGuess && userGuess < 1 && userGuess > 100){
            message.textContent = "PLEASE ENTER A NUMBER BETWEEN 1 & 100!";
            message.style.color = "red";
            return;
        }
    

        //check if guess is correct,too high or too low
       if (userGuess === secretNumber) 
      {
        message.textContent = `Correct! The number was ${secretNumber}`;
        message.style.color = "green";
        checkBtn.disabled = true;

      }   
      else if(userGuess > secretNumber){
        message.textContent = "TOO HIGH";
        message.style.color = "red";

      }
      else{
        message.textContent = "TOO LOW";
        message.style.color = "red";
      }

      //update the number of attempts
      trials.textContent = `Trials: ${tries}`;
    }
        

);

//reset button click event - restart the game
restartBtn.addEventListener("click",
    function(){
        secretNumber = Math.floor(Math.random() * 100)+ 1; //generate new number
        console.log("New Secret number:",secretNumber);
        tries = 0;
        message.textContent = "";
        trials.textContent = "";
        guessInput.value = "";
        checkBtn.disabled = false;
    }
);
