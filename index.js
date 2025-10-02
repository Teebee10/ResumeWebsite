var hydroAudio = new Audio('Audios/hydroAmbience.wav');
var ambButton = document.getElementById("ambButton");

ambButton.addEventListener("click", function() {
    hydroAudio.play();
})