// Налаштування канви
var canvasMy = document.getElementById("canvas-board");
var c = canvasMy.getContext("2d");

var CANVAS_SIZE = 600;

var CANVAS_WIDTH = 1024;
var CANVAS_HEIGHT = 1024;

canvasMy.width = CANVAS_WIDTH;
canvasMy.height = CANVAS_HEIGHT;

var PHOTO_ID = 0;
function SaveFractal() {
  var canvases = document.querySelectorAll("canvas");
  var activeCanvas = null;

  canvases.forEach(function(canvas) {
    if (getComputedStyle(canvas).display === "block") {
      activeCanvas = canvas;
    }
  });

  // Якщо знайдена активна канва
  if (activeCanvas) {
    var link = document.createElement("a");
    link.href = activeCanvas.toDataURL("image/png");
    link.download = `fractal${PHOTO_ID}.png`;
    PHOTO_ID++;
    link.click();
  } else {
    console.warn("Активна канва (display: block) не знайдена.");
  }
}


//==================================================================
var START_POSITION = { x: 0, y: 0 };
var OFFSET = { x: 0, y: 0 };
var POINT = { x: 0, y: 0 };

var isDragging = false;

var SCALE = 1.0;

var CENTER_X = canvasMy.width / 2;
var CENTER_Y = canvasMy.height / 2;

var isFractal = true;

var prevPoint = null;
//==================================================================
// параметри для побудови фракталу
var IS_CIRCLE = false;
var SIZE_LINE = 10;
var COLOR_LINE = `#ff9000`;
var COLOR_BACKGROUND = "#ffffff";
var clockOrderCircle = true;
var CIRCLE_DIRECTION = -1;
var ITERATIONS = 4;
var K_EDITOR = 0;

var POINTS = [];

class CPoint {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }
}

// Малювання фракткла кривої за масивом збережених точок
function DrawFractalLine() {
  c.beginPath();
  for (var i = 0; i < POINTS.length; ++i) {
    if (IS_CIRCLE && i < POINTS.length - 1) {
      drawArcBetween(POINTS[i], POINTS[i + 1]);
    }
    if (!IS_CIRCLE) {
      c.lineTo(POINTS[i].x, POINTS[i].y);
    }
  }
  c.stroke();
  if (!IS_CIRCLE) {
    c.closePath();
  }
}

// Функція малювання дуг
function drawArcBetween(p1, p2) {
  if (!p1 || !p2 || !p1.x || !p1.y || !p2.x || !p2.y) {
    console.error("Невірні координати для p1 або p2");
    return;
  }

  var centerX = (p1.x + p2.x) / 2;
  var centerY = (p1.y + p2.y) / 2;
  var radius = Math.hypot(p2.x - p1.x, p2.y - p1.y) / 2;

  var angle = Math.atan2(p2.y - p1.y, p2.x - p1.x) - Math.PI / 2;
  var startAngle = CIRCLE_DIRECTION * angle - Math.PI / 2;
  var endAngle = CIRCLE_DIRECTION * angle + Math.PI / 2;

  var clockOrder = false;

  c.beginPath();
  c.arc(centerX, centerY, radius, startAngle, endAngle, clockOrder);
  c.stroke();
}

// Крива Гільберта-Пеано
function GenerateHilbertPeanoCurve(order, x, y, xi, yi, xj, yj) {
  // console.log("Draw fractal ");
  if (order <= 0) {
    var middleX = x + (xi + yi) / 2;
    var middleY = y + (xj + yj) / 2;

    POINTS.push(new CPoint(middleX, middleY));
    return;
  }

  GenerateHilbertPeanoCurve(
    order - 1,
    x,
    y,
    yi / 2 + K_EDITOR,
    xi / 2 + K_EDITOR,
    yj / 2 - K_EDITOR,
    xj / 2 - K_EDITOR
  );
  GenerateHilbertPeanoCurve(
    order - 1,
    x + xi / 2,
    y + xj / 2,
    xi / 2 + K_EDITOR,
    yi / 2 + K_EDITOR,
    xj / 2 - K_EDITOR,
    yj / 2 - K_EDITOR
  );
  GenerateHilbertPeanoCurve(
    order - 1,
    x + xi / 2 + yi / 2,
    y + xj / 2 + yj / 2,
    xi / 2 + K_EDITOR,
    yi / 2 + K_EDITOR,
    xj / 2 - K_EDITOR,
    yj / 2 - K_EDITOR
  );
  GenerateHilbertPeanoCurve(
    order - 1,
    x + xi / 2 + yi,
    y + xj / 2 + yj,
    -yi / 2 + K_EDITOR,
    -xi / 2 + K_EDITOR,
    -yj / 2 - K_EDITOR,
    -xj / 2 - K_EDITOR
  );
}


// ОСНОВНА функція для малювання фракталу
function DrawFractal() {
  c.clearRect(0, 0, canvasMy.width, canvasMy.height);

  c.fillStyle = COLOR_BACKGROUND;
  c.fillRect(0, 0, canvasMy.width, canvasMy.height);

  c.save();
  c.translate(OFFSET.x, OFFSET.y);
  c.scale(SCALE, SCALE);

  c.strokeStyle = COLOR_LINE;
  c.lineWidth = SIZE_LINE;
  POINTS = [];

  GenerateHilbertPeanoCurve(
    ITERATIONS,
    0,
    0,
    canvasMy.width,
    0,
    0,
    canvasMy.height
  );

  DrawFractalLine();
  c.restore();
}


// Отримання даних фрактала
var typeLine = document.getElementById("lineGenerator");
typeLine.addEventListener("change", function () {
  var selectedValue = this.value;

  var editLineContainer = document.getElementById("edit-lines-container");
  var circleDirectionContainer = document.getElementById(
    "direction-circle-container"
  );

  if (selectedValue == "circle") {
    IS_CIRCLE = true;
    K_EDITOR = 0;
    editLineContainer.style.display = "none";
    circleDirectionContainer.style.display = "block";
  } else {
    IS_CIRCLE = false;
    editLineContainer.style.display = "block";
    circleDirectionContainer.style.display = "none";
  }
  console.log("Вибрано:", selectedValue);
  // Можеш далі з цим щось робити

  DrawFractal();
});

var iterationInput = document.getElementById("nInput");
iterationInput.addEventListener("change", function () {
  ITERATIONS = parseInt(iterationInput.value);

  if(ITERATIONS <=0 || ITERATIONS >10 ){
    window.alert("Кількість ітерацій має бути більшою за 0 і меншою за 10");
    iterationInput.classList.add("error-input");
  }else{
   
    iterationInput.classList.remove("error-input");

    console.log("new num iter");
    DrawFractal();
  }
 
});

var sizeLineSlider = document.getElementById("sizeLineSlider");
sizeLineSlider.addEventListener("input", function () {
  SIZE_LINE = sizeLineSlider.value;

  console.log("new size");

  DrawFractal();
});

var directionCircle = document.getElementById("direction-circle");
directionCircle.addEventListener("change", function () {
  // Оновлюємо значення змінної в залежності від того, чи чекбокс вибраний
  CIRCLE_DIRECTION = directionCircle.checked == true ? 1 : -1;
  DrawFractal();
  // Лог для перевірки
  console.log("Чекбокс вибраний:", CIRCLE_DIRECTION);
});

var editLineSlider = document.getElementById("edit-line");
editLineSlider.addEventListener("input", function () {
  K_EDITOR = parseFloat(editLineSlider.value);

  console.log("new k = " + K_EDITOR);

  DrawFractal();
});

// var colorSlider = document.getElementById("colorSlider");
// colorSlider.addEventListener("input", function(){

//   console.log("new color");
//   lineColor =  Math.min(360, Math.max(0, colorSlider.value));

//   DrawFractal();

// });

var colorSelector = document.getElementById("colorSelector");
colorSelector.addEventListener("input", function () {
  // console.log("new color");
  // lineColor =  Math.min(360, Math.max(0, colorSlider.value));

  COLOR_LINE = colorSelector.value;
  console.log(COLOR_LINE); // Виведе обраний колір в форматі #RRGGBB

  DrawFractal();
});

var colorBackground = document.getElementById("colorBack");
colorBackground.addEventListener("input", function () {
  // console.log("new color");
  // lineColor =  Math.min(360, Math.max(0, colorSlider.value));

  COLOR_BACKGROUND = colorBackground.value;
  console.log(COLOR_LINE); // Виведе обраний колір в форматі #RRGGBB

  DrawFractal();
});


//Поворот фракталу
let angle = 0;

const rotateLeft = document.getElementById('rotateLeft');
rotateLeft.addEventListener("click", function () {
  angle = (angle - 90 + 360) % 360;
  redrawWithRotation();
});

const rotateRight = document.getElementById('rotateRight');
rotateRight.addEventListener("click", function () {
  angle = (angle + 90) % 360;
  redrawWithRotation();
});

function redrawWithRotation() {
  const size = canvasMy.width;

  c.setTransform(1, 0, 0, 1, 0, 0);
  c.clearRect(0, 0, canvasMy.width, canvasMy.height);

  switch (angle) {
    case 0:
      // no translate
      break;
    case 90:
      c.translate(size, 0);
      break;
    case 180:
      c.translate(size, size);
      break;
    case 270:
      c.translate(0, size);
      break;
  }

  c.rotate((angle * Math.PI) / 180);
  DrawFractal();
}

DrawFractal();

// ===============================================================
function DrawGenerator(startX, startY, lenghtCube, angle) {
  c.save();

  var step = lenghtCube / 4;

  c.beginPath();

  c.moveTo(step, lenghtCube - step);
  c.lineTo(step, step);
  c.lineTo(lenghtCube - step, step);
  c.lineTo(lenghtCube - step, lenghtCube - step);
  c.stroke();

  c.restore();
}


function DrawGilbertPeanoCurve(n, ax, ay, bx, by, angle) {
  if (n == 0) return;
  var sideLenght = bx - ax;

  c.save();

  if (angle > 0) {
    c.translate(ax + sideLenght, ay);
  } else if (angle < 0) {
    c.translate(ax, ay + sideLenght);
  } else {
    c.translate(ax, ay);
  }
  c.rotate((angle * Math.PI) / 180);

  if (n == 1) {
    DrawGenerator(ax, ay, sideLenght, angle);
    c.rotate((-angle * Math.PI) / 180);
    c.restore();
    return;
  }

  var halfSide = sideLenght / 2;
  var quoterSide = sideLenght / 4;
  var eightSide = sideLenght / 8;

  DrawGilbertPeanoCurve(n - 1, ax, ay + halfSide, ax + halfSide, by, 90);

  c.beginPath();
  c.moveTo(ax + eightSide, ay + halfSide + eightSide);
  c.lineTo(ax + eightSide, ay + halfSide - eightSide);
  c.stroke();

  DrawGilbertPeanoCurve(n - 1, ax, ay, ax + halfSide, ay + halfSide, 0);

  c.beginPath();
  c.moveTo(ax + halfSide - eightSide, ay + halfSide - eightSide);
  c.lineTo(ax + halfSide + eightSide, ay + halfSide - eightSide);
  c.stroke();

  DrawGilbertPeanoCurve(n - 1, ax + halfSide, ay, bx, ay + halfSide, 0);

  c.beginPath();
  c.moveTo(bx - eightSide, ay + halfSide - eightSide);
  c.lineTo(bx - eightSide, ay + halfSide + eightSide);
  c.stroke();

  DrawGilbertPeanoCurve(n - 1, ax + halfSide, ay + halfSide, bx, by, -90);
  c.rotate((-angle * Math.PI) / 180);
  c.restore();
}

























// const zoomFactor = 1.1;

// // Масштабування та переміщення
// canvas.addEventListener('wheel', (e) => {

//     const mouseX = e.clientX - canvas.offsetLeft;
//     const mouseY = e.clientY - canvas.offsetTop;

//     if (e.deltaY < 0) {
//       // Збільшення зображення
//       scale *= zoomFactor;
//   } else {
//       // Зменшення зображення, але мінімальний масштаб 1
//       scale = Math.max(scale / zoomFactor, 1); // Мінімальний зум = 1
//   }

//     // Розрахунок зміщення, щоб зберегти точку під курсором
//     offsetX = mouseX - (mouseX - offsetX) * zoomFactor;
//     offsetY = mouseY - (mouseY - offsetY) * zoomFactor;

//     drawFractal();
// });

// canvas.addEventListener('mousedown', (e) => {
//     lastMouseX = e.clientX;
//     lastMouseY = e.clientY;
//     canvas.addEventListener('mousemove', onMouseMove);
// });

// canvas.addEventListener('mouseup', () => {
//     canvas.removeEventListener('mousemove', onMouseMove);
// });

// function onMouseMove(e) {
//     const dx = e.clientX - lastMouseX;
//     const dy = e.clientY - lastMouseY;
//     offsetX += dx;
//     offsetY += dy;
//     lastMouseX = e.clientX;
//     lastMouseY = e.clientY;
//     drawFractal();
// }

// function zoomIn() {

//   scale *= zoomFactor;
//   drawFractal();
// }

// function zoomOut() {

//   scale = Math.max(scale / zoomFactor, 1); // Мінімальний зум = 1
//   drawFractal();
// }

// // Функція для налаштування канваса при завантаженні
// function initializeCanvas() {

//   offsetX = canvas.width / 2;
//   offsetY = canvas.height / 2;
//   // Початкові зміщення та масштабування для відображення фрактала
//   offsetX =0;
//   offsetY =0;
//   scale = 1;  // Масштабування для першого малювання

//   drawFractal();
// }

// function drawFractal() {

//     c.clearRect(0, 0, canvas.width, canvas.height); // Очищення канви

//     // Встановлюємо трансформації: масштаб і зміщення
//     c.save();
//     c.translate(offsetX, offsetY);
//     c.scale(scale, scale);

//     c.fillStyle = "black";
//     c.fillRect(start, start, end - start, end - start); // Наприклад, фон
//     // Малюємо фрактал Гільберта Пеано
//     DrawGilbertPeanoCurve2(2, start, start, end-start, end-start, 0, 0, 10);

//     c.restore();
// }

// window.onload = function() {
//   initializeCanvas();
// }
