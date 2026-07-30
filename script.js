const startButton = document.getElementById("startgame");
const resetButton = document.getElementById("reset");
const myCanvas = document.getElementById("myCanvas");
const ctx = myCanvas.getContext('2d');
const gridSize = 20;
const tilecount = myCanvas.width/gridSize;
const appleImg = new Image();
appleImg.src = 'apple.png';
const headImg = new Image();
headImg.src = 'head.png';
let speed, score, snakeLoc, velocity, foodLoc, gameInterval;
let headAngle = 90;
let wait  = false;

function init(){
    snakeLoc = [{ x: Math.floor(Math.random() * tilecount),
                  y: Math.floor(Math.random() * tilecount)}];   
    velocity = { x:1, y:0};
    foodLoc = randomPos();
    score=0;
    speed=150;
    startButton.style.display = "none";
    clearInterval(gameInterval);
    gameInterval = setInterval(gameLoop, speed);
}

function randomPos(){
    let newPos;
    do{
        newPos = {x : Math.floor(Math.random()*tilecount),
                   y : Math.floor(Math.random()*tilecount)};
    } while(snakeLoc.some(part => part.x === newPos.x && part.y === newPos.y));
    return newPos;
}

function increaseSpeed(){
    if (speed>=100){
        speed-=5;
        clearInterval(gameInterval);
        gameInterval = setInterval(gameLoop, speed);
    }
}

function draw(){
    console.log("inside draw");
    ctx.fillStyle = 'black';
    ctx.fillRect(0,0, myCanvas.width, myCanvas.height);

    ctx.fillStyle = '#5F9D40';
    for (let i = 1; i<snakeLoc.length; i++){
        const part = snakeLoc[i];
        ctx.fillRect(part.x*gridSize, part.y*gridSize, gridSize, gridSize);
    }
    
    drawRotatedImage(headImg, (snakeLoc[0].x * gridSize)-2.5, (snakeLoc[0].y * gridSize)-2.5, 25, 25, headAngle);
    ctx.drawImage(appleImg, foodLoc.x * gridSize, foodLoc.y * gridSize, gridSize, gridSize);
};

function gameLoop(){
    
    const headLoc = {
        x: snakeLoc[0].x + velocity.x,
        y: snakeLoc[0].y + velocity.y
    };

    headLoc.x = (headLoc.x + tilecount)%tilecount;
    headLoc.y = (headLoc.y + tilecount)%tilecount;


    if (snakeLoc.some(segment => headLoc.x === segment.x && headLoc.y === segment.y)){
        console.log(snakeLoc);
        console.log(headLoc);
        console.log("crashed");
        clearInterval(gameInterval);
        resetButton.style.display = "inline-block";
        return;
    }

    snakeLoc.unshift(headLoc);

    if(headLoc.x === foodLoc.x && headLoc.y === foodLoc.y){
        score++;
        foodLoc = randomPos();
        increaseSpeed();
    }else{
        snakeLoc.pop();
    }

    draw();

}

function drawRotatedImage(image, x, y, width, height, angle) {
    ctx.save();
    ctx.translate(x + width / 2, y + height / 2);
    ctx.rotate(angle * Math.PI / 180);
    ctx.drawImage(image, -width / 2, -height / 2, width, height);
    ctx.restore();
}

document.addEventListener("keydown", (e)=>{
    const validKeys = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "w", "a", "s", "d"]
    if(wait) return;
    if (validKeys.includes(e.key)){
        switch(e.key){
            case "ArrowUp":
            case "w":
                if (velocity.y === 0) {
                    velocity = {x:0, y:-1}
                    headAngle=0;
                };
                break;
            case "ArrowDown":
            case "s":
                if (velocity.y === 0) {
                    velocity = {x:0, y:1};
                    headAngle=180;
                }
                break;
            case "ArrowLeft":
            case "a":
                if (velocity.x === 0) {
                    velocity = {x:-1, y:0};
                    headAngle=270;
                }
                break;
            case "ArrowRight":
            case "d":
                if (velocity.x ===0) {
                    velocity = {x:1, y:0};
                    headAngle=90;
                }
                break;
        }
        wait = true;
        setTimeout(() => {wait = false;}, 100);
    }
});

resetButton.addEventListener("click", function(){
    headAngle=90;
    ctx.fillStyle = 'black';
    ctx.fillRect(0,0, myCanvas.width, myCanvas.height);
    resetButton.style.display = "none";
    startButton.style.display = "inline-block";
});

startButton.addEventListener("click", init)

