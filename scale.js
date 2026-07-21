
const scaleInput = document.getElementById("scaleSlider");
var SCALE = 1.0;

scaleInput.addEventListener("input", function () {
  var prevScale = SCALE;
  SCALE = scaleInput.value;

  //console.log("SCALE = " + SCALE);
  //drawFractal();

  OFFSET.x = CENTER_X - (CENTER_X - OFFSET.x) * (SCALE / prevScale);
  OFFSET.y = CENTER_Y - (CENTER_Y - OFFSET.y) * (SCALE / prevScale);

  DrawFractal();
});

// Масштабування колесом миші
canvasMy.addEventListener("wheel", (event) => {
  event.preventDefault();
  const scaleFactor = 1.1;
  const mouseX = event.offsetX;
  const mouseY = event.offsetY;

  //console.log("MOUSE x = " + parseFloat(mouseX).toFixed(0) + " y = " + mouseY);

  var newScale = event.deltaY < 0 ? SCALE * scaleFactor : SCALE / scaleFactor;

  if (newScale < 0.5 || newScale > 3) {
    newScale = newScale < 0.5 ? 0.5 : 3.0;
  }

  // Коригуємо зміщення, щоб центр масштабування залишався під мишею
  OFFSET.x = mouseX - (mouseX - OFFSET.x) * (newScale / SCALE);
  OFFSET.y = mouseY - (mouseY - OFFSET.y) * (newScale / SCALE);

  SCALE = newScale;

  DrawFractal();
});

// Початок переміщення мишкою
canvasMy.addEventListener("mousedown", (event) => {
  isDragging = true;
  POINT.x = event.clientX;
  POINT.y = event.clientY;
});

// Переміщення
canvasMy.addEventListener("mousemove", (event) => {
  if (!isDragging) return;

  let dx = event.clientX - POINT.x;
  let dy = event.clientY - POINT.y;

  OFFSET.x += dx / 3;
  OFFSET.y += dy / 3;

  POINT.x = event.clientX;
  POINT.y = event.clientY;

  DrawFractal();
});

// Завершення переміщення
canvasMy.addEventListener("mouseup", () => (isDragging = false));
canvasMy.addEventListener("mouseleave", () => (isDragging = false));




// function DrawСurve(startX, startY, lenghtCube, angle, color, lineWidth) {
//   c.save();

//   var step = lenghtCube / 4; // оце 4 винести на повзунок

//   c.beginPath();

//   var add = 0;
//   var pluser = 10;
//   var k = 0;
//   var m = 0;

//   //c.moveTo(step + add+(step/2), lenghtCube - step);
//   //c.arc(2*step + add, lenghtCube - step, (step)+m, -Math.PI, 0);

//   c.moveTo(step + add, lenghtCube - step);
//   c.lineTo(step + pluser, step + k);
//   c.lineTo(lenghtCube - step - pluser, step + k);
//   c.lineTo(lenghtCube - step - add, lenghtCube - step);
//   c.stroke();

//   c.restore();
// }

// function DrawGilbertPeanoCurve2(n, ax, ay, bx, by, angle, color, lineWidth) {
//   if (n == 0) return;

//   var sideLenght = bx - ax;

//   c.save();

//   const currentQuality = 5;

//   console.log("current COLOR PEANO = " + color);

//   c.strokeStyle = ` hsl(${(color + ax / 3) % 360}, 100%, ${20 + ((n * currentQuality) % 51)
//     }%)`;

//   c.lineWidth = lineWidth;

//   if (angle > 90 || angle < -90) {
//     c.translate(ax + sideLenght, ay + sideLenght);
//   } else if (angle > 0) {
//     c.translate(ax + sideLenght, ay);
//     //console.log("transl 1");
//   } else if (angle < 0) {
//     c.translate(ax, ay + sideLenght);
//     // console.log("transl 2");
//   } else {
//     c.translate(ax, ay);
//     // console.log("transl 3");
//   }

//   c.rotate((angle * Math.PI) / 180);
//   //console.log("rotate");

//   if (n == 1) {
//     DrawСurve(0, 0, sideLenght, angle);
//     //console.log("n==1 return");
//     c.rotate((-angle * Math.PI) / 180);
//     c.restore();
//     return;
//   }

//   var halfSide = sideLenght / 2;
//   var quoterSide = sideLenght / 2 ** (n - 1);
//   var eightSide = sideLenght / 2 ** (n + 1);

//   DrawGilbertPeanoCurve2(
//     n - 1,
//     0,
//     0 + halfSide,
//     0 + halfSide,
//     sideLenght,
//     90,
//     color,
//     lineWidth
//   );

//   var divider = 1;

//   c.beginPath();
//   c.lineTo(eightSide / divider, halfSide + eightSide / divider);
//   c.lineTo(eightSide / divider, halfSide - eightSide / divider);
//   c.stroke();

//   DrawGilbertPeanoCurve2(n - 1, 0, 0, halfSide, halfSide, 0, color, lineWidth);

//   c.beginPath();
//   c.lineTo(halfSide - eightSide / divider, halfSide - eightSide / divider);
//   c.lineTo(halfSide + eightSide / divider, halfSide - eightSide / divider);
//   c.stroke();

//   DrawGilbertPeanoCurve2(
//     n - 1,
//     halfSide,
//     0,
//     sideLenght,
//     halfSide,
//     0,
//     color,
//     lineWidth
//   );

//   c.beginPath();
//   c.lineTo(sideLenght - eightSide / divider, halfSide - eightSide / divider);
//   c.lineTo(sideLenght - eightSide / divider, halfSide + eightSide / divider);
//   c.stroke();

//   DrawGilbertPeanoCurve2(
//     n - 1,
//     halfSide,
//     halfSide,
//     sideLenght,
//     sideLenght,
//     -90,
//     color,
//     lineWidth
//   );

//   c.rotate((-angle * Math.PI) / 180);
//   c.restore();
// }

// // Функція для малювання фракталу
// function drawFractal() {
//   c.fillStyle = isDarkTheme == true ? "black" : "white";

//   c.fillRect(0, 0, canvasMy.width, canvasMy.height);

//   // Очищення канви
//   //console.log("Draw fractal");

//   c.save();
//   c.translate(OFFSET.x, OFFSET.y);
//   c.scale(SCALE, SCALE);

//   var currentColor = `rgb(234, 16, 140)`;

//   var gradient = c.createLinearGradient(0, 0, canvasMy.width, canvasMy.height);

//   var hueStart = !isNaN(COLOR_LINE) ? COLOR_LINE % 360 : 0; // Якщо lineColor не число, використовуємо 0
//   var hueEnd = !isNaN(COLOR_LINE) ? (COLOR_LINE + 30) % 360 : 30; // Аналогічно для hueEnd

//   // Додаємо кольори до градієнта з використанням hsl()
//   gradient.addColorStop(0, `hsl(${hueStart}, 100%, 50%)`); // Початковий колір
//   gradient.addColorStop(1, `hsl(${hueEnd}, 100%, 50%)`);

//   //Малюємо фрактал Гільберта Пеано
//   //   DrawGilbertPeanoCurve2( 5, 0, 0,
//   //     canvasMy.width,canvasMy.height,
//   //     0,
//   //     currentColor,
//   //     8
//   //   );

//   // c.beginPath();
//   c.strokeStyle = gradient;
//   c.lineWidth = SIZE_LINE;
//   POINTS = [];
//   GenerateHilbertPeanoCurve(2, 0, 0, canvasMy.width, 0, 0, canvasMy.height);
//   var add = 0;
//   var pluser = 0;
//   var k = 0;
//   var m = 0;
//   c.beginPath();
//   for (let i = 0; i < POINTS.length - 1; ++i) {
//     if (IS_CIRCLE) {
//       drawArcBetween(POINTS[i], POINTS[i + 1]);
//     } else {
//       if (i % 4 === 0) {
//         // Додаємо першу точку (c.moveTo)
//         c.lineTo(POINTS[i].x, POINTS[i].y + add);
//       } else if (i % 4 === 1) {
//         // Додаємо другу точку (c.lineTo)
//         c.lineTo(POINTS[i].x, POINTS[i].y + k + pluser);
//       } else if (i % 4 === 2) {
//         // Додаємо третю точку (c.lineTo)

//         c.lineTo(POINTS[i].x, POINTS[i].y + k - pluser);
//       } else if (i % 4 == 3) {
//         // Додаємо четверту точку (c.lineTo)

//         c.lineTo(POINTS[i].x, POINTS[i].y - add);

//         // c.stroke();
//       }
//       // }else{
//       //   console.log("else__");
//       //   c.strokeStyle = "blue";
//       //   c.lineTo(POINTS[i].x, POINTS[i].y);
//       //   c.strokeStyle = "red";
//       // }

//       //
//     }
//   }
//   c.stroke();
//   c.closePath();

//   //DrawComplexFractal();

//   c.restore();
// }

// const MIN_SCALE = 0.5;
// const MAX_SCALE = 2;

// var panning = false;

// var START_POSITION = { x: 0, y: 0 };
// var zoom = document.getElementById("canvas-board");

// var mashtab = CANVAS_SIZE/CANVAS_HEIGHT;

// function setTransform() {
//     //drawFractal();
//     DrawComplexFractal();
//   }

// zoom.onmousedown = function (e) {
//     e.preventDefault();

//     START_POSITION = { x: e.clientX/mashtab + POINT_X, y: e.clientY/mashtab - POINT_Y };
//     console.log("Client x = "+ e.clientX+" y = "+ e.clientY);
//     panning = true;
//   };

//   zoom.onmouseup = function (e) {
//     panning = false;
//   };

//   zoom.onmousemove = function (e) {
//     e.preventDefault();

//     if (!panning) {
//       return;
//     }

//     POINT_X = e.clientX/mashtab - START_POSITION.x;
//     POINT_Y = e.clientY/mashtab - START_POSITION.y;

//     setTransform();
//   };

//   // zoom.onwheel = function (e) {
//   //   e.preventDefault();

//   //   // // Рахуємо відстань від миші до точки на канві
//   //   // // var xs = (e.clientX - POINT_X) / SCALE;
//   //   // // var ys = (e.clientY - POINT_Y) / SCALE;

//   //   // var rect = zoom.getBoundingClientRect();
//   //   // var mouseX = (e.clientX - rect.left - POINT_X) / SCALE;
//   //   // var mouseY = (e.clientY - rect.top - POINT_Y) / SCALE;
//   //   // // console.log("XS = "+ xs + " ys = "+ ys);
//   //   // // console.log("Client x = "+ e.clientX+" y = "+ e.clientY);

//   //   // // Визначаємо напрямок зуму
//   //   // var delta = e.wheelDelta ? e.wheelDelta : -e.deltaY;

//   //   // var scaleFactor = delta > 0 ? 1.2 : 1 / 1.2;
//   //   // var newScale = SCALE * scaleFactor;

//   //   // if (newScale < MIN_SCALE || newScale > MAX_SCALE) return;

//   //   // // Коригуємо позицію для збереження точки фокусу на місці
//   //   // // POINT_X = e.clientX - xs * SCALE;
//   //   // // POINT_Y = e.clientY - ys * SCALE;

//   //   // POINT_X += (mouseX * newScale - mouseX * SCALE);
//   //   // POINT_Y += (mouseY * newScale - mouseY * SCALE);
//   //   // SCALE = newScale;

//   //    // Отримуємо координати курсора відносно канви
//   //    var rect = zoom.getBoundingClientRect();
//   //    var fixedPointX = e.clientX - rect.left;
//   //    var fixedPointY = e.clientY - rect.top;

//   //    // Визначаємо напрямок масштабування
//   //    var delta = e.wheelDelta ? e.wheelDelta : -e.deltaY;
//   //    var nextScale = delta > 0 ? SCALE * 1.2 : SCALE / 1.2;

//   //    // Обмежуємо масштаб
//   //    if (nextScale < MIN_SCALE || nextScale > MAX_SCALE) return;

//   //    // **Розрахунок нового зміщення для збереження фокусу**
//   //    POINT_X = nextScale / SCALE * (POINT_X - fixedPointX) + fixedPointX;
//   //    POINT_Y = nextScale / SCALE * (POINT_Y - fixedPointY) + fixedPointY;

//   //    SCALE = nextScale;

//   //   setTransform();
//   // };

//   zoom.onwheel = function (e) {
//     e.preventDefault();

//     // Отримуємо координати канви
//     var rect = zoom.getBoundingClientRect();
//     var mouseX = e.clientX - rect.left;
//     var mouseY = e.clientY - rect.top;

//     // Центр канви
//     var centerX = canvas.width / 2;
//     var centerY = canvas.height / 2;

//     // Визначаємо новий масштаб
//     var delta = e.wheelDelta ? e.wheelDelta : -e.deltaY;
//     var nextScale = delta > 0 ? SCALE * 1.2 : SCALE / 1.2;

//     // Обмежуємо масштаб
//     if (nextScale < MIN_SCALE || nextScale > MAX_SCALE) return;

//     // **Коригуємо зсув так, щоб точка під курсором залишалася на місці**
//     POINT_X = centerX - (centerX - POINT_X) * (nextScale / SCALE) - (mouseX - centerX) * (1 - nextScale / SCALE);
//     POINT_Y = centerY - (centerY - POINT_Y) * (nextScale / SCALE) - (mouseY - centerY) * (1 - nextScale / SCALE);

//     SCALE = nextScale;

//     setTransform();
// };

// // Початкові параметри
// let scale = 1;
// let offsetX = 0, offsetY = 0; // Зсув по X та Y
// let lastX = 0, lastY = 0; // Попередня позиція миші
// let isDragging = false;

// // Функція для відмальовування зображення
// function drawImage() {
//     с.clearRect(0, 0, canvasMy.width, canvasMy.height); // Очищаємо канву
//     с.save();
//     с.translate(offsetX, offsetY);
//     с.scale(scale, scale);
//    // DrawComplexFractal();
//    c.fillStyle= "red";
// c.fillRect(scale*10, scale*10, scale*10, scale*10);

//     с.restore();
// }

// // Масштабування колесом миші
// canvasMy.addEventListener("wheel", (event) => {
//     event.preventDefault();
//     const scaleFactor = 1.1;
//     const mouseX = event.offsetX;
//     const mouseY = event.offsetY;

//     // Розрахунок нового масштабу
//     const newScale = event.deltaY < 0 ? scale * scaleFactor : scale / scaleFactor;

//     // Обмеження масштабу
//     if (newScale < 0.5 || newScale > 5) return;

//     // Корекція зміщення, щоб центр масштабування залишався під мишею
//     offsetX = mouseX - ((mouseX - offsetX) * (newScale / scale));
//     offsetY = mouseY - ((mouseY - offsetY) * (newScale / scale));

//     scale = newScale;
//     drawImage();
// });

// // Початок переміщення
// canvasMy.addEventListener("mousedown", (event) => {
//     isDragging = true;
//     lastX = event.clientX;
//     lastY = event.clientY;
// });

// // Переміщення миші
// canvasMy.addEventListener("mousemove", (event) => {
//     if (!isDragging) return;

//     const dx = event.clientX - lastX;
//     const dy = event.clientY - lastY;

//     offsetX += dx;
//     offsetY += dy;

//     lastX = event.clientX;
//     lastY = event.clientY;

//     drawImage();
// });

// // Закінчення переміщення
// canvasMy.addEventListener("mouseup", () => isDragging = false);
// canvasMy.addEventListener("mouseleave", () => isDragging = false);

// // Перемальовка при зміні розміру вікна
// window.addEventListener("resize", () => {
//     c.width = window.innerWidth;
//     c.height = window.innerHeight;
//     drawImage();
// });
