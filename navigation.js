// Логіка переходу між сторінками

var geoSettings = document.getElementById("geometry-settings");
var algSettings = document.getElementById("algebraic-settings");

var algCanvas = document.getElementById("canvas-board-alg");
var geoCanvas = document.getElementById("canvas-board");

algSettings.style.display="none";
algCanvas.style.display = "none";

// geoSettings.style.display="none";
// geoCanvas.style.display="none";


var geoButton = document.getElementById("geoBtn");
var algButton = document.getElementById("algBtn");

geoButton.addEventListener("click", function(){
    geoButton.classList.add("active-page");
    algButton.classList.remove("active-page");

    geoSettings.style.display="block";
    geoCanvas.style.display = "block";
    algSettings.style.display="none";
    algCanvas.style.display="none";

});


algButton.addEventListener("click", function(){
    geoButton.classList.remove("active-page");
    algButton.classList.add("active-page");

    geoSettings.style.display="none";
    geoCanvas.style.display = "none";
    algSettings.style.display="block";
    algCanvas.style.display = "block";
    //c.clearRect(0, 0, canvasMy.width, canvasMy.height);
});
