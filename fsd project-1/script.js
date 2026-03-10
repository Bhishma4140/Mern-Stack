const block=document.querySelector(".blocks");
const wrapper=document.querySelector(".wrapper");
const ball=document.querySelector(".ball");
const slider = document.querySelector(".slider");

let flag = true 

const widthOfScreen = 1280

const sideOfBlock = (widthOfScreen/50);
console.log(wrapper.clientWidth);   

let blocks=[],visited=[]

let blockPosition = {
    top: 0,
    left: 0
}

function getRandomIndex(min,max){
    return Math.floor(Math.random()*max+min)
}

//A Class for the Blocks
class Block{
    constructor(id, color, className,top ,left, text){
        Object.assign(this,{id,color,className});

        this.div = document.createElement('div');
        this.div.classList.add(className);
        this.div.setAttribute('id',id);
        this.div.innerHTML = `${text}`;
        
        Object.assign(this.div.style,{
            width: `${sideOfBlock}px`,
            height: `${sideOfBlock}px`,
            backgroundColor: color,
            top: `${top}px`,
            left: `${left}px`
        })
        
        block.appendChild(this.div);
    }
}

//Making multiple blocks
let screenWidth = block.clientWidth;
for (let i = 0; i < 356; i++) {

    visited[i]=false;

    let red=getRandomIndex(30,150);
    let green=getRandomIndex(30,150);
    let blue=getRandomIndex(30,150);

    color =`rgb(${red},${green},${blue})`;

    let obj = new Block(`block-${i+1}`,color, 'smallBlocks', blockPosition.top, blockPosition.left, i+1);
    blocks.push(obj)

    //we have to minus the 45.52 width because the actual left positions of the blocks are reflected a little late and hence
    //the actual break of the line of blocks was not accurate
    if(blockPosition.left >= screenWidth-sideOfBlock){
        blockPosition.top +=sideOfBlock
        blockPosition.left = 0
    }
    else blockPosition.left+=sideOfBlock
}

//for the movement of the ball
let movements = {
    dy:5,
    dx:5,
    x:0,
    y:0,
    diameter:10
}

//assigning properties to the ball
Object.assign(ball.style, {
    width: `${movements.diameter}px`,
    height: `${movements.diameter}px`,
    borderRadius: `${movements.diameter/2}px`,
    backgroundColor: 'rgb(255, 165, 0)',
    position: 'absolute',
    left: '50%',
    bottom: `10%`
})

//conditions to move the ball inside the box constantly
function moveBall(){
    let width= wrapper.clientWidth;
    let height = wrapper.clientHeight;

    checkGameOVer();
    checkSliderTouch();
    checkBlockCollision();

    [movements.x,movements.y]=[movements.x + movements.dx,movements.y+movements.dy];

    if( (movements.x<0) || (movements.x>width-movements.diameter) ){
        movements.x = Math.max(0, Math.min(movements.x, width-movements.diameter))
        movements.dx = -movements.dx;
    }

    if( (movements.y<0) || (movements.y>height-movements.diameter) ){
        movements.y = Math.max(0, Math.min(movements.y, height-movements.diameter))
        movements.dy = -movements.dy;
    }

    
    ball.style.left=`${movements.x}px`;
    ball.style.bottom=`${movements.y}px`;
}


let sliderPosition = {
    middleXPos: 0,
    rightXPos: 0,
    leftXPos: 0
}
function handleSliderPosition(event){
    sliderPosition.middleXPos = (widthOfScreen * event.target.value) / 100;
    sliderPosition.rightXPos = sliderPosition.middleXPos + 100;
    sliderPosition.leftXPos = sliderPosition.middleXPos - 100;
}

//to check the collision of the slider and the ball
function checkSliderTouch(){

    let ballProperties = ball.getBoundingClientRect();
    let sliderproperties = slider.getBoundingClientRect();
    let sliderTop = sliderproperties.top;
    let ballBottom = ballProperties.bottom;
    let ballX = ballProperties.x;

    if(ballBottom >= sliderTop && (ballX >= sliderPosition.leftXPos && ballX <= sliderPosition.rightXPos)){
        movements.dy = -movements.dy;
        if(ballX < sliderPosition.middleXPos){
            movements.dx = -movements.dx;
        }
    }
}

function checkBlockCollision(){
    let ballProperties = ball.getBoundingClientRect();

    let ballX = ballProperties.x;
    let ballY = ballProperties.y;

    if(checkBallTopBottomCollision(ballX,ballY)){

    }
    else checkBallLeftRightCollision(ballX,ballY)
}

//to check the collision of the blocks and the ball

function checkBallTopBottomCollision(ballX,ballY){
    for (let index = 0; index < blocks.length; index++) {
        let block = document.getElementById(blocks[index].id);
        let currentBlockProperties = block.getBoundingClientRect();

        let blockX = currentBlockProperties.x;
        let blockY = currentBlockProperties.y;

        //check ball top and block bottom collision or ball bottom and block top collision
        if(((ballY <= blockY+sideOfBlock && ballY>=blockY) && (ballX>=blockX && ballX+10<=blockX+sideOfBlock) && !visited[index])
        || ((ballY+10 <= blockY+sideOfBlock && ballY+10 >= blockY) && (ballX>=blockX && ballX<=blockX) && !visited[index])){
            visited[index]=true;
            //flag = false;
            movements.dy = (-1) * movements.dy;
            block.classList.add("remove");
            break;
        }
    }
}

function checkBallLeftRightCollision(ballX,ballY){
    for (let index = 0; index < blocks.length; index++) {
        let block = document.getElementById(blocks[index].id);
        let currentBlockProperties = block.getBoundingClientRect();

        let blockX = currentBlockProperties.x;
        let blockY = currentBlockProperties.y;

        //check ball left and block right collision or check ball right and block left collision
        if((ballY >= blockY && ballY <= blockY+sideOfBlock && (ballX <= blockX+sideOfBlock && ballX >= blockX) && !visited[index]) 
        || ((ballY >= blockY && ballY <= blockY+sideOfBlock) && (ballX+10 >= blockX && ballX+10 <=blockX+sideOfBlock)) && !visited[index] ) {
            visited[index]=true;
            //flag = false;
            movements.dx = (-1) * movements.dx;
            block.classList.add("remove");
            break;
        }
    }
}

let popUpContainer = document.querySelector('.popUpContainers');
function checkGameOVer(){
    let ballProperties = ball.getBoundingClientRect();
    let ballY = ballProperties.y;
    if(ballY+12 >= wrapper.clientHeight){
        popUpContainer.classList.add('scaleUp')
        flag = false;
    }
}

//an infinite calling function to keep the animation going
start = () => {
    if(flag){
        moveBall();
    }
    window.requestAnimationFrame(start);
}
start()