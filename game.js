let gameResult=document.getElementById("gameResult");
let userInput=document.getElementById("userInput");
let randomNumber=Math.ceil(Math.random()*100);


function checkGuess(){
    let guessNumber=userInput.value;
    if(guessNumber>randomNumber){
        gameResult.textContent="Too high! Try again";
        gameResult.style.background="#34e5ebff";
    }
    else if(guessNumber<randomNumber){
    gameResult.textContent="Too Low! Try again";
        gameResult.style.background="#595f9aff";
    }
 else if(guessNumber==randomNumber){
    gameResult.textContent="Congralutaions! You did it!";
        gameResult.style.background="#34eba8ff";
    }
else{
   gameResult.textContent="Invalid input! Please enter thr number between 1 and 100";
        gameResult.style.background="rgba(235, 82, 52, 1)";

}



}