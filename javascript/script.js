let count_animal= 0;
let count_plant = 0;
const canvas = document.getElementById("greenArt");
const ctx = canvas.getContext("2d");
const colours = ["#72BB44, #1EA125", "#25864C", "#384A10"];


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

ctx.fillStyle = "#39703B";
ctx.fillrect (0, 0, canvas.width, canvas.height);

canvas.addEventListener("click", function(event) {
    console.log("Canvas Clicked!");
});

function drawCricle (x, y, radius, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
}

canvas.addEventListener("click", function(event){
    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left) * (canvas.width/rect.width);
    const y = (event.clientY - rect.top) * (canvas.height/rect.height);
    console.log (x,y);

    const radius = 10 + Math.random * 25;
    const index = Math.floor(Math.random() * colours.length);
    drawCricle(x, y, radius, colours[index]);
});

