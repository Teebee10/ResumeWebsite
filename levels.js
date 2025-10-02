const imageContainer = document.getElementById("image-container");
const images = document.querySelectorAll(".images:not(#image-white)");

var imageList = [];
images.forEach(image => {
    imageList.push(image);
});

var currImage = 1;
var cycleImage = 1;

var lastTime = Date.now();
var deltaTime = 0.0;
var animAmount = 0.0;
var moveMultiplier = 10;

function TimeTick() {
    let currentTime = Date.now();
    deltaTime = (currentTime - lastTime) / 1000;
    lastTime = currentTime;

    UpdateAnimation();

    requestAnimationFrame(TimeTick);
}

function UpdateAnimation() {
    if (animAmount > 0.0) {
        animAmount -= deltaTime;
        imageContainer.style.left = (animAmount * moveMultiplier) + "%";

        images.forEach(image => {
            image.style.filter = "brightness(" + ((animAmount * 500) + 100) + "%)";
        });

    } else {
        animAmount = 0.0;
        imageContainer.style.left = "0%";

        images.forEach(image => {
            image.style.filter = "brightness(100%)";
        });
    }
}

function CycleImage() {
    // Cycle backwards if move multiplier is negative
    if (moveMultiplier < 0) {
        currImage = currImage - 1 < 1 ? imageList.length : currImage - 1;
    } else {
        currImage = currImage + 1 > imageList.length ? 1 : currImage + 1;
    }

    imageList.forEach(image => {
        image.style.zIndex = "0";
    });

    imageList[currImage - 1].style.zIndex = "2";

    

    console.log(currImage);
}

function RightArrow() {
    animAmount = 0.2;
    moveMultiplier = 10;

    CycleImage();
}

function LeftArrow() {
    animAmount = 0.2;
    moveMultiplier = -10;

    CycleImage();
}

// Modifies the image container to match the height of the image elements
function UpdateGridHeight() {
    const imageHeight = img.getBoundingClientRect().height;
    document.querySelector("#image-container").style.height = imageHeight + "px";
}

TimeTick();

const img = document.querySelector(".images");
img.onload = UpdateGridHeight();

window.addEventListener("resize", UpdateGridHeight);