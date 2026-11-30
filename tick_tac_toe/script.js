let boxes = document.querySelectorAll(".box");
let message = document.getElementById("message");
let turn = "X";
let gameOver = false;
let successChances = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];
function checkWinner() {
    for (let i = 0; i < successChances.length; i++) {
        let a = successChances[i][0];
        let b = successChances[i][1];
        let c = successChances[i][2];
        if (boxes[a].innerHTML == turn &&
            boxes[b].innerHTML == turn &&
            boxes[c].innerHTML == turn) {
            message.innerHTML = "Player " + turn + " Wins!";
            gameOver = true;
            return;
        }
    }
}
for (let i = 0; i < boxes.length; i++) {
    boxes[i].addEventListener("click", function() {
        if (boxes[i].innerHTML == "" && gameOver == false) {
            boxes[i].innerHTML = turn;
            checkWinner();
            if (gameOver == false) {
                let count = 0;
                for (let j = 0; j < boxes.length; j++) {
                    if (boxes[j].innerHTML != "") {
                        count++;
                    }
                }
                if (count == 9) {
                    message.innerHTML = "Game Draw!";
                    gameOver = true;
                }
                else {
                    if (turn == "X") {
                        turn = "O";
                    }
                    else {
                        turn = "X";
                    }
                    message.innerHTML = "Player " + turn + " Turn";
                }
            }
        }
    });
}
function resetGame() {
    for (let i = 0; i < boxes.length; i++) {
        boxes[i].innerHTML = "";
    }
    turn = "X";
    gameOver = false;
    message.innerHTML = "Player X Turn";
    message.innerHTML = "Player Y Turn";
}