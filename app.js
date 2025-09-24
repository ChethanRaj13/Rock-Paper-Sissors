let usercount = 0;
let compcount = 0;

let choices = document.querySelectorAll(".choice");
let msg = document.querySelector("#msg");
let userscore = document.querySelector(".user-score");
let compscore = document.querySelector(".comp-score");

const genCompChoice = () => {
    let options = ["rock", "sissor", "paper"];
    const randindx = Math.floor(Math.random() * 3);
    return options[randindx];
}

const drawmsg = () => {
    msg.innerText = "It is a Draw";
    msg.style.backgroundColor = "#081b31";
}

const showwin = (decision, userchoice, compchoice) => {
    if (decision) {
        msg.innerText = `You win. Your ${userchoice} beats ${compchoice}`;
        usercount++;
        userscore.innerText = usercount;
        msg.style.backgroundColor = "green";
    } else {
        compcount++;
        msg.innerText = `You lose. Your ${userchoice} was defeated by ${compchoice}`;
        compscore.innerText = compcount;
        msg.style.backgroundColor = "red";
    }
};



const playgame = (userchoice) => {
    let compchoice = genCompChoice();
    if(compchoice === userchoice){
        drawmsg();
    }
    else {
        let userwin = true;
        if(userchoice === "rock") {
            userwin = compchoice === "paper" ? true : false;
        }
        else if(userchoice === "paper") {
            userwin = compchoice === "sissor" ? false : true;
        }
        else if(userchoice === "sissor") {
            userwin = compchoice === "rock" ? false : true;
        }
        showwin(userwin, userchoice, compchoice);
    }

}

choices.forEach((choice) => {
    choice.addEventListener("click",() => {
        const userchoice = choice.getAttribute("id");
        playgame(userchoice);
    });
});