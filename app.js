let boxes = document.querySelectorAll(".box");
let Resetbtn = document.querySelector(".Reset-btn");
let Newgamebtn = document.querySelector(".Newgame-btn");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let TurnO = true;
let count = 0; 

const winPattern = [
    [0,1,2],[0,3,6],[0,4,8],
    [1,4,7],[2,5,8],[2,4,6],
    [3,4,5],[6,7,8]
];


const showWinner = (winner) => {
    msg.innerText = `🎉 Congratulations! Winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disableBoxes();
};


const showDraw = () => {
    msg.innerText = `😐 Game Draw ho gaya`;
    msgcontainer.classList.remove("hide");
};


const disableBoxes = () => {
    boxes.forEach((box) => box.disabled = true);
};


const enableBoxes = () => {
    boxes.forEach((box) => {
        box.disabled = false;
        box.innerText = "";
    });
};


const resetGame = () => {
    TurnO = true;
    count = 0;
    enableBoxes();
    msgcontainer.classList.add("hide");
};


const checkWinner = () => {
    for (let pattern of winPattern) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {
            if (pos1Val === pos2Val && pos2Val === pos3Val) {
                showWinner(pos1Val);
                return true;
            }
        }
    }
    return false;
};


boxes.forEach((box) => {
    box.addEventListener("click", () => {

        if (TurnO) {
            box.innerText = "⭕";
            TurnO = false;
        } else {
            box.innerText = "❌";
            TurnO = true;
        }

        box.disabled = true;
        count++;

        let isWinner = checkWinner();

        
        if (count === 9 && !isWinner) {
            showDraw();
        }
    });
});


Resetbtn.addEventListener("click", resetGame);
Newgamebtn.addEventListener("click", resetGame);