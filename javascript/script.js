let count_animal= 0;
let count_plant = 0;
const canvas = document.getElementById("greenArt");
const ctx = canvas.getContext("2d");
const colours = ["#72BB44, #1EA125", "#25864C", "#384A10"];
let speed = 2;
let circleX = 50;
let circleY = 125;
 let radius = 25;

function showAlert () {
    alert("That's not it...Keep looking!")
}

function swapColours() {
    document.getElementById("body").style.color = "white";
    document.body.style.backgroundColor = "#39703B";

}

function changeAnimalImage () {
    count_animal ++;
    let image = document.getElementById("animal");
    if (count_animal == 1) {
        image.src = "images/Animal2.jpg";
    }
    else if (count_animal == 2) {
        image.src = "images/Animal3.jpg";
    }
    else if (count_animal >= 3) {
        image.src = "images/Animal1.jpg";
        count_animal = 0;
    }
}

function changePlantImage () {
    count_plant ++;
    let image2 = document.getElementById("plant");
    if (count_plant == 1) {
        image2.src = "images/Nature2.jpg";
    }
    else if (count_plant == 2) {
        image2.src = "images/Nature3.jpg";
    }
    else if (count_plant >= 3) {
        image2.src = "images/Nature1.jpg";
        count_plant = 0;
    }
}

/*function drawCricle (circleX, circleY, radius, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(circleX, circleY, radius, 0, Math.PI * 2);
    ctx.fill();
}

function drawPattern () {
    ctx.fillStyle = "#39703B";
    ctx.fillRect (0,0, canvas.width, canvas.height);

    for (let i = 0; i < 150; i++) {
        let circleX = Math.random() * canvas.width;
        let circleY = Math.random() * canvas.height;
        let radius = 5 + Math.random() *25;
        let index = Math.floor(Math.random() * colours.length);
        let color = colours[index];
       drawCricle (circleX, circleY, radius, color);
  
    }   
}*/


function animate() {
    ctx.clearRect (0, 0, canvas.width, canvas.height);
     ctx.fillStyle = "#39703B";
    ctx.fillRect (0,0, canvas.width, canvas.height);
    
    ctx.fillStyle = "green";
    ctx.beginPath();
    ctx.arc(circleX, circleY, radius, 0, Math.PI * 2);
    ctx.fill();

    /*for (let i = 0; i < 150; i++) {
        let circleX = Math.random() * canvas.width;
        let circleY = Math.random() * canvas.height;
        let radius = 5 + Math.random() *25;
        let index = Math.floor(Math.random() * colours.length);
        let color = colours[index];
       drawCricle (circleX, circleY, radius, color);
  
    } */  

    circleX += speed;

    if (circleX + radius >= canvas.width || circleX - radius <= 0) {
        speed *= -1;
    }
    requestAnimationFrame(animate);

}
animate();
