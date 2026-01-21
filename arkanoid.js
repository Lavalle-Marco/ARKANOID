let canvas = document.getElementById("Canvas");
let ctx = canvas.getContext("2d");


let x = 240; 
let y = 160;
let dx = 2;
let dy = -2;


let barraX = 200;

let destra = false;
let sinistra = false;


let mattoni = [];
for(let c=0; c<5; c++) {
    mattoni[c] = [];
    for(let r=0; r<3; r++) {
        mattoni[c][r] = { x: 0, y: 0, stato: 1 };
    }
}

document.addEventListener("keydown", tastoPremuto, false);
document.addEventListener("keyup", tastoNonPremuto, false);

function tastoPremuto(e) {
    if(e.key == "Right" || e.key == "ArrowRight") {
        destra = true;
    }
    else if(e.key == "Left" || e.key == "ArrowLeft") {
        sinistra = true;
    }
}

function tastoNonPremuto(e) {
    if(e.key == "Right" || e.key == "ArrowRight") {
        destra = false;
    }
    else if(e.key == "Left" || e.key == "ArrowLeft") {
        sinistra = false;
    }
}

function disegna() {
    ctx.clearRect(0, 0, 480, 320);

    ctx.beginPath();
    ctx.arc(x, y, 10, 0, Math.PI*2);
    ctx.fillStyle = "#0095DD";
    ctx.fill();
    ctx.closePath();

    ctx.beginPath();
    ctx.rect(barraX, 320-10, 75, 10); 
    ctx.fillStyle = "#0095DD";
    ctx.fill();
    ctx.closePath();

    for(let c=0; c<5; c++) {
        for(let r=0; r<3; r++) {
            if(mattoni[c][r].stato == 1) {
                let brickX = (c*(75+10))+30;
                let brickY = (r*(20+10))+30;
                mattoni[c][r].x = brickX;
                mattoni[c][r].y = brickY;

                ctx.beginPath();
                ctx.rect(brickX, brickY, 75, 20);
                ctx.fillStyle = "#0095DD";
                ctx.fill();
                ctx.closePath();

                if(x > brickX && x < brickX+75 && y > brickY && y < brickY+20) {
                    dy = -dy;
                    mattoni[c][r].stato = 0;
                }
            }
        }
    }


    if(x + dx > 480-10 || x + dx < 10) {
        dx = -dx;
    }
    
  
    if(y + dy < 10) {
        dy = -dy;
    } 
    else if(y + dy > 320-10) {
        if(x > barraX && x < barraX + 75) {
            dy = -dy; 
        }
        else {
            document.location.reload(); 
            
        }
    }

    if(destra && barraX < 480-75) {
        barraX += 7;
    }
    else if(sinistra && barraX > 0) {
        barraX -= 7;
    }

    x += dx;
    y += dy;

    requestAnimationFrame(disegna);
}

disegna();