let boxes = document.querySelectorAll(".box");
let resetBtn=document.querySelector("#reset-btn");
let turnX=true;
let msgContainer=document.querySelector(".msg-container");
let newBtn=document.querySelector(".newGame")
let msg=document.querySelector(".msg");
let container =document.querySelector(".container");
const winningPatterns =[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
]
boxes.forEach((box) => {
    box.addEventListener("click",()=>{
        if (turnX) {
            box.innerHTML="X";
            turnX=false;
        }
        else{
            box.innerText="O";
            turnX=true;
        }
        box.disabled= true;
        checkWinner();
    });
});

const disableBoxes=()=>{
    for (let box of boxes) {
        box.disabled=true;
    }
}
const enableBoxes=()=>{
    for (let box of boxes) {
        box.disabled=false;
        box.innerText="";
        msgContainer.classList.add("hide");
        container.classList.remove("hide");
        resetBtn.classList.remove("hide"); 
    }
}

const checkWinner =()=>{
    for (let pattern of winningPatterns) {
        let pos1Val=boxes[pattern[0]].innerText;
        let pos2Val=boxes[pattern[1]].innerText;
        let pos3Val=boxes[pattern[2]].innerText;
        if (pos1Val!="" && pos2Val!="" && pos3Val!="") {
           if (pos1Val===pos2Val && pos2Val===pos3Val) {
            showWinner(pos1Val);
        } 
    }
}
}

const showWinner=(winner)=>{
        msg.innerText=`Congratulations, The Winner is ${winner}`;
        msgContainer.classList.remove("hide");
        container.classList.add("hide");
        resetBtn.classList.add("hide"); 
        disableBoxes();
}

const resetGame=()=>{
    turnX=true;
    enableBoxes();
}


resetBtn.addEventListener("click",resetGame)
newBtn.addEventListener("click",resetGame)