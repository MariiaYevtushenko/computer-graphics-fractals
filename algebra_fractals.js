var canvasAlg = document.getElementById("canvas-board-alg");
var ctx = canvasAlg.getContext("2d");

var CANVAS_SIZE_A = 600;

var CANVAS_WIDTH_A = 800;
var CANVAS_HEIGHT_A = 800;

canvasAlg.width = CANVAS_WIDTH_A;
canvasAlg.height = CANVAS_HEIGHT_A;

var scaleFactor = 1 / parseFloat(CANVAS_WIDTH_A / 8);

var originR = 0;
var originI = 0;


// Отримання інформації про параметри іт.д
const drawBtn = document.getElementById("draw-btn");
document.getElementById("color-neon-container").style.display = "none";

var colorNeonInput = document.getElementById("color-neon-slider");
colorNeonInput.addEventListener("change", function () {
  FRACTAL.neonIndex = parseInt(colorNeonInput.value);
});

var maxIterInput = document.getElementById("maxIter");
maxIterInput.addEventListener("change", function () {
  FRACTAL.maxIteration = parseInt(maxIterInput.value);
  console.log("Змінено MAX iteration " + FRACTAL.maxIteration);

  if (FRACTAL.maxIteration <= 0 || FRACTAL.maxIteration > 500) {
    window.alert(
      "Значення максимальної кількості ітерацій має бути більшою за 0 і меншою за 500"
    );
    drawBtn.disabled = true;
    drawBtn.classList.add("disabled");
    maxIterInput.classList.add("error-input");
  } else {
    drawBtn.disabled = false;
    drawBtn.classList.remove("disabled");
    maxIterInput.classList.remove("error-input");
  }
});

var schemeInput = document.getElementById("fractalScheme");
schemeInput.addEventListener("change", function () {
  FRACTAL.colorScheme = this.value;
  console.log("Змінено палітру на " + FRACTAL.colorScheme);

  if (FRACTAL.colorScheme == "darkNeon") {
    document.getElementById("color-neon-container").style.display = "block";
  } else {
    document.getElementById("color-neon-container").style.display = "none";
  }
});

var conditionStop = document.getElementById("condition-stop");
conditionStop.addEventListener("change", function () {
  FRACTAL.stopCondition = parseFloat(conditionStop.value);
  console.log("Зміненo condition STOP " + FRACTAL.conditionStop);

  if (FRACTAL.stopCondition <= 0 || FRACTAL.stopCondition > 100) {
    window.alert(
      "Значення умови припинення ітерацій має бути  більшим за 0 і меншим за 100"
    );
    drawBtn.disabled = true;
    drawBtn.classList.add("disabled");
    conditionStop.classList.add("error-input");
  } else {
    drawBtn.disabled = false;
    drawBtn.classList.remove("disabled");
    conditionStop.classList.remove("error-input");
  }
});

var fractalTypeInput = document.getElementById("fractalType");
fractalTypeInput.addEventListener("change", function () {
  FRACTAL.name = this.value;
  console.log("Тип фракталу змінено на:", FRACTAL.name);

  var cInput = document.getElementById("c-input-container");
  if (
    FRACTAL.name == "maldenbrot" ||
    FRACTAL.name == "m-sinZplusC" ||
    FRACTAL.name == "m-sinhZplusC"
  ) {
    cInput.style.display = "none";
  } else {
    cInput.style.display = "block";
  }

  if (FRACTAL.name == "maldenbrot" || FRACTAL.name == "baseJulia") {
    conditionStop.value = 4;
    FRACTAL.stopCondition = 4;
  } else {
    conditionStop.value = 50;
    FRACTAL.stopCondition = 50;
  }
});

var crInput = document.getElementById("c-real");
crInput.addEventListener("input", function () {
  FRACTAL.cr = parseFloat(this.value);
  console.log("FRACTAL.cr = " + FRACTAL.cr);

  if (Math.abs(FRACTAL.cr) > 12) {
    window.alert("Значення реальної частини c має бути в межах [-12;12]");
    drawBtn.disabled = true;
    drawBtn.classList.add("disabled");
    crInput.classList.add("error-input");
  } else if (Math.abs(FRACTAL.cr) < 0.000001 && Math.abs(FRACTAL.cr) != 0) {
    window.alert(
      "Замале число! Значення реальної частини c має бути більшим за 0.000001"
    );
    drawBtn.disabled = true;
    drawBtn.classList.add("disabled");
    crInput.classList.add("error-input");
  } else {
    drawBtn.disabled = false;
    drawBtn.classList.remove("disabled");
    crInput.classList.remove("error-input");
  }
});

var ciInput = document.getElementById("c-image");
ciInput.addEventListener("input", function () {
  FRACTAL.ci = parseFloat(this.value);
  console.log("FRACTAL.ci = " + FRACTAL.ci);

  if (Math.abs(FRACTAL.ci) > 12) {
    window.alert("Значення уявної частини c має бути в межах [-12;12]");
    drawBtn.disabled = true;
    drawBtn.classList.add("disabled");
    ciInput.classList.add("error-input");
  } else if (Math.abs(FRACTAL.ci) < 0.000001 && Math.abs(FRACTAL.ci) != 0) {
    window.alert(
      "Замале число! Значення уявної частини c має бути більшим за 0.000001"
    );
    drawBtn.disabled = true;
    drawBtn.classList.add("disabled");
    ciInput.classList.add("error-input");
  } else {
    drawBtn.disabled = false;
    drawBtn.classList.remove("disabled");
    ciInput.classList.remove("error-input");
  }
});


// Клас для збереження інформації про фрактал
class FractalInfo {
  constructor(
    name,
    cr,
    ci,
    maxIteration,
    colorScheme,
    stopCondition,
    neonIndex
  ) {
    this.name = name;
    this.cr = cr;
    this.ci = ci;
    this.maxIteration = maxIteration;
    this.colorScheme = colorScheme;
    this.stopCondition = stopCondition;
    this.neonIndex = neonIndex;
  }
}

var FRACTAL = new FractalInfo(
  fractalTypeInput.value,
  parseFloat(crInput.value),
  parseFloat(ciInput.value),
  parseInt(maxIterInput.value),
  schemeInput.value,
  parseFloat(conditionStop.value),
  parseInt(colorNeonInput.value)
);

function PrintFractalInfo() {
  console.log("===== Інформація про фрактал =====");
  console.log("Тип фракталу:", FRACTAL.name);
  console.log("cr (дійсна частина):", FRACTAL.cr);
  console.log("ci (уявна частина):", FRACTAL.ci);
  console.log("Максимальна кількість ітерацій:", FRACTAL.maxIteration);
  console.log("Схема відображення:", FRACTAL.colorScheme);
  console.log("Condition Stop:", FRACTAL.stopCondition);
  console.log("Neon color:", FRACTAL.neonIndex);

  console.log("==================================");
}

//    "sinZplusC"  +  >50
//    "sinZmulC"
//   "baseJulia"
//    "sinhZplusC" +  > 50

// Заповнення пікселя
function PlotPoint(x, y) {
  ctx.beginPath();
  ctx.arc(x, y, 1, 0, Math.PI * 2, true);
  ctx.fill();
}

//отримання кольору пукселя за к і кольоровою схемою
function GetColorScheme(id, k) {
  var rainbow = [
    "rgb(255, 0, 0)",
    "rgb(255, 120, 1)",
    "rgb(255, 255, 11)",
    "rgb(34, 219, 19)",
    "rgb(36, 46, 255)",
    "rgb(30, 5, 146)",
    "rgb(200, 0, 249)",
    "rgb(198, 50, 120)",
  ];

  var sunWinter = [
    "rgb(4, 0, 85)",
    "rgb(4, 1, 65)",
    "rgb(17, 12, 97)",
    "rgb(9, 3, 119)",
    "rgb(43, 116, 200)",
    "rgb(64, 131, 206)",
    "rgb(31, 104, 188)",
    "rgb(54, 140, 238)",
    "rgb(255, 255, 127)",
    "rgb(255, 255, 0)",
    "rgb(255, 255, 49)",
    "rgb(231, 231, 33)",
    "rgb(255, 255, 255)",
    "rgb(238, 235, 255)",
    "rgb(36, 46, 255)",
    "rgb(59, 69, 255)",
    "rgb(94, 102, 255)",
    "rgb(40, 22, 120)",
    "rgb(25, 4, 115)",
    "rgb(25, 10, 94)",
  ];

  var cherry = [
    "rgb(85, 0, 45)",
    "rgb(121, 24, 24)",
    "rgb(146, 5, 47)",
    "rgb(128, 31, 31)",
    "rgb(233, 107, 113)",
    "rgb(238, 108, 125)",
    "rgb(221, 83, 101)",
    "rgb(149, 24, 78)",
    "rgb(123, 10, 59)",
  ];

  var candy = [
    "#925e78",
    "#a8799b",
    "#bd93bd",
    "#f2edeb",
    "#f05356",
    "#f58848",
    "#f8a239",
    "#f9a952",
    "#fabc2a",
  ];

  var spring = [
    "#ffbdda",
    "#f0b0ea",
    "#d5f186",
    "#a7e689",
    "#beea80",
    "#d3f075",
    "#e5d329",
    "#907818",
    "#34460d",
  ];

  switch (id) {
    case "rainbow":
      return rainbow[k % rainbow.length];
    case "sunWinter":
      return sunWinter[k % sunWinter.length];
    case "cherry":
      return cherry[k % cherry.length];
    case "spring":
      return spring[k % spring.length];
    case "candy":
      return candy[k % candy.length];

    case "orange":
      return `rgb(${255 - k}, ${180 + (k ** 2 % 99)}, ${30})`;
    case "frozenPink":
      var r = Math.max(0, 200 - 3 * k);
      var g = Math.min(255, 80 + 3 * Math.sin(k * 0.1) * 50 + k); // більше варіації на зеленому
      var b = Math.min(255, 180 + Math.log(k + 1) * 20);
      var a = Math.min(1, 0.4 + k / 120);
      return `rgba(${r}, ${g}, ${b}, ${a})`;
    case "lazure":
      return `rgba(${Math.min(30 + ((k * 3) % 225), 255)}, ${Math.min(
        120 + (k ** 2 % 135),
        255
      )}, ${Math.min(180 + ((k * 1.5) % 95), 255)}, ${Math.max(
        0.6,
        Math.cos(k / 15) * 0.3 + 0.6
      ).toFixed(2)})`;

    case "darkNeon":
      //var colorIndex = 150;
      var colorIndex = FRACTAL.neonIndex;
      return `hsl(${(k + colorIndex) % 360}, ${(100 - 4 * k) % 100}%, ${
        (k * 6) % 100
      }%)`;
    case "grey":
      var l = 5;
      return `rgb(${k + k * l}, ${k + k * l}, ${k + k * l})`;
  }
}


canvasAlg.addEventListener("wheel", (e) => {
  var rect = canvasAlg.getBoundingClientRect(); // позиція канваса

  const scaleX = canvasAlg.width / rect.width;
  const scaleY = canvasAlg.height / rect.height;

  const x = (e.clientX - rect.left) * scaleX;
  const y = (e.clientY - rect.top) * scaleY;

  var [newR, newI] = ScreenToWorld(x, y);

  originR = Math.abs(newR) < 4 ? newR : 0;
  originI = Math.abs(newI) < 4 ? newI : 0;

  if (e.deltaY < 0) {
    scaleFactor /= 1.2;
  } else {
    scaleFactor *= 1.2;
    if (scaleFactor > 1 / parseFloat(CANVAS_WIDTH_A / 4)) {
      scaleFactor = 1 / parseFloat(CANVAS_WIDTH_A / 4);
    }
  }

  ctx.clearRect(0, 0, canvasAlg.width, canvasAlg.height);
  DrawFractalAlgebraic();
});

// Повернення в початкову позицію
function Reset() {
  scaleFactor = 1 / parseFloat(CANVAS_WIDTH_A / 8);
  originI = 0;
  originR = 0;
  ctx.clearRect(0, 0, canvasAlg.width, canvasAlg.height);
  DrawFractalAlgebraic();
}


// Для мандельброта і похідних
function PlotInSetMaldenbrot(x, y) {
  var [cr, ci] = ScreenToWorld(x, y);
  var zr = 0;
  var zi = 0;

  var iteration = 0;

  for (var k = 0; k < FRACTAL.maxIteration; k++) {
    var zr_;
    var zi_;

    if (FRACTAL.name == "m-sinZplusC") {
      zr_ = Math.sin(zr) * Math.cosh(zi) + cr; // a`
      zi_ = Math.cos(zr) * Math.sinh(zi) + ci; // b`
    } else if (FRACTAL.name == "m-sinhZplusC") {
      zr_ = Math.sinh(zr) * Math.cos(zi) + cr;
      zi_ = Math.cosh(zr) * Math.sin(zi) + ci;
    } else {
      zr_ = zr * zr - zi * zi + cr; // a`
      zi_ = 2 * zr * zi + ci; // b`
    }

    zr = zr_;
    zi = zi_;

    if (zr * zr + zi * zi > parseFloat(FRACTAL.stopCondition)) {
      break;
    }
    iteration++;
  }

  if (iteration == FRACTAL.maxIteration) {
    ctx.fillStyle = "black";
  } else {
    ctx.fillStyle = GetColorScheme(FRACTAL.colorScheme, iteration);
  }

  PlotPoint(x, y);
}

function PlotInSet(x, y) {
  var [cr, ci] = [FRACTAL.cr, FRACTAL.ci];
  var [zr, zi] = ScreenToWorld(x, y);

  // var [cr, ci] = ScreenToWorld(x, y);
  // var zr = 0;
  // var zi = 0;

  var iter = 0;

  for (var k = 0; k < FRACTAL.maxIteration; k++) {
    var zr_;
    var zi_;

    if (FRACTAL.name == "sinZplusC") {
      zr_ = Math.sin(zr) * Math.cosh(zi) + cr; // a`
      zi_ = Math.cos(zr) * Math.sinh(zi) + ci; // b`
    } else if (FRACTAL.name == "sinZmulC") {
      let sin_real = Math.sin(zr) * Math.cosh(zi);
      let sin_imag = Math.cos(zr) * Math.sinh(zi);

      let new_zr = sin_real * cr - sin_imag * ci;
      let new_zi = sin_real * ci + sin_imag * cr;

      zr_ = new_zr;
      zi_ = new_zi;
    } else if (FRACTAL.name == "baseJulia") {
      zr_ = zr * zr - zi * zi + cr; // a`
      zi_ = 2 * zr * zi + ci; // b`
    } else if (FRACTAL.name == "sinhZplusC") {
      zr_ = Math.sinh(zr) * Math.cos(zi) + cr;
      zi_ = Math.cosh(zr) * Math.sin(zi) + ci;
    }

    zr = zr_;
    zi = zi_;

    if (
      FRACTAL.name == "sinZplusC" ||
      FRACTAL.name == "sinhZplusC" ||
      FRACTAL.name == "sinZmulC"
    ) {
      if (zi > parseFloat(FRACTAL.stopCondition)) {
        break;
      }
    } else {
      if (zr * zr + zi * zi > parseFloat(FRACTAL.stopCondition)) {
        break;
      }
    }

    iter++;
  }

  if (iter == maxIter) {
    ctx.fillStyle = "black";
  } else {
    ctx.fillStyle = GetColorScheme(FRACTAL.colorScheme, iter);
  }

  PlotPoint(x, y);
}


// ОСНОВНА функція для малювання
function DrawFractalAlgebraic() {
  ctx.clearRect(0, 0, canvasAlg.width, canvasAlg.height);
  PrintFractalInfo();
  console.log("Малюю фрактал ...");
  for (var x = 0; x < canvasAlg.width; x++) {
    for (var y = 0; y < canvasAlg.height; y++) {
      if (
        FRACTAL.name == "maldenbrot" ||
        FRACTAL.name == "m-sinZplusC" ||
        FRACTAL.name == "m-sinhZplusC"
      ) {
        PlotInSetMaldenbrot(x, y);
      } else {
        PlotInSet(x, y);
      }
    }
  }
  console.log("Фрактал намальовано :)");
}


// Для переведення координат з xy в ri
function ScreenToWorld(x, y) {
  //let scaleFactor = 4.0 / canvasAlg.width;
  const r = originR + (x - CANVAS_WIDTH_A / 2) * scaleFactor;
  const i = originI - (y - CANVAS_HEIGHT_A / 2) * scaleFactor;
  return [r, i];
}

function WorldToScreen(r, i) {
  const x = (r - originR) / scaleFactor + CANVAS_WIDTH_A / 2;
  const y = -(i - originI) / scaleFactor + CANVAS_HEIGHT_A / 2;

  return [x, y];
}
































// var STOP_CONDITION = 10; // радіус кола через якке відображається
// const maxIteration = 100; // оце відповідає за деталізацію промальовування

// function mandelbrot(cx, cy) {
//   let x = 0,
//     y = 0,
//     iteration = 0;

//   while (x * x + y * y <= STOP_CONDITION && iteration < maxIteration) {
//     let xNew = x * x - y * y + cx;
//     var yNew = 2 * x * y + cy;
//     x = xNew;
//     y = yNew;
//     iteration++;
//   }
//   return iteration;
// }

// function drawMandelbrot() {
//   const imgData = c.getImageData(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
//   const pixels = imgData.data;

//   for (let px = 0; px < CANVAS_WIDTH; px++) {
//     for (let py = 0; py < CANVAS_HEIGHT; py++) {
//       let cx = (px / CANVAS_WIDTH) * 3.0 - 2.2; // посувати право ліво // те на що множиться (5.0) це зум він має бути і там і  там однаковий
//       let cy = (py / CANVAS_HEIGHT) * 3.0 - 1.5; // оце 1.5 це посувати в гору вниз
//       let iter = mandelbrot(cx, cy);
//       let color = iter == maxIteration ? 0 : (iter * 102) % 173; // остача від ділення це буде як насиченість кольору блідніше яксравіше ( тут юзати прості числа)
//       let index = (py * CANVAS_WIDTH + px) * 4;
//       pixels[index] = color;
//       pixels[index + 1] = color - 255;
//       pixels[index + 2] = 255 - color / 2;
//       pixels[index + 3] = 255 - color / 3;
//     }
//   }
//   c.putImageData(imgData, 0, 0);
// }

//drawMandelbrot();

// var MAX_K=200;
// var MAX_R=3;

// // Створюємо ImageData для швидкого малювання
// var imageData = c.createImageData(canvasMy.width, canvasMy.height);
// var data = imageData.data; // Це Uint8ClampedArray, де кожні 4 значення — це [R, G, B, A]

// function FractalFormula(x, y){
//   var c = 0.85;
//   // return Math.sin(num)+c;
//   return {
//     x: Math.sin(x) - Math.cos(y) + c,
//     y: Math.sin(y) - Math.cos(x) + c
//   };
// }

// function DrawComplexFractal(){

//   let index = 0; // Індекс у масиві пікселів

//   for(var i=0; i<canvasMy.height; i++){
//     for(var j=0; j<canvasMy.width; j++){
//       var k=0;

// var koef = 3;
//       var x0 = ((j - canvasMy.width / 2 + POINT_X/2) / (canvasMy.width / 2)) * (koef/ SCALE);
//       var y0 = ((i - canvasMy.height / 2 + POINT_Y/2) / (canvasMy.height / 2)) * (koef/ SCALE);

//       var z = new CComplexNumber(x0, y0);

//       while(k<MAX_K && z.modul()< MAX_R){
//         // var newX = FractalFormula(z.x);
//         // var newY = FractalFormula(z.y);

//         // z.update(newX, newY);

//         var newZ = FractalFormula(z.x, z.y);
//         z.update(newZ.x, newZ.y);

//         k++;
//       }
//       //console.log("k = " + k);

//       var r ; // Обмежуємо значення до 255
//       var g ;
//       var b ;
//       if(k==MAX_K){
//         r=0;
//         g=0;
//         b=0;

//       }else{
//         var r = Math.min(255, k + k*20); // Обмежуємо значення до 255
//         var g = Math.min(255, (k ** 7) % 25 + 90);
//         var b = Math.min(255, Math.floor(k + parseInt(Math.sqrt(k)) + 80));
//       }

//       var pixelColor = `rgb(${r}, ${g}, ${b})`;
//      // console.log("color = " + pixelColor);

//        // Записуємо кольори в ImageData
//        data[index] = r;     // Червоний
//        data[index + 1] = g; // Зелений
//        data[index + 2] = b; // Синій
//        data[index + 3] = 255; // Прозорість (A = 255 означає непрозорий піксель)

//        index += 4; // Переходимо до наступного пікселя

//     }

//   }

//   c.putImageData(imageData, 0, 0);
// }

// c.clearRect(0, 0, canvasMy.width, canvasMy.height);

// //DrawComplexFractal();

// var z= new CComplexNumber(3,4);
// console.log("MODUL = " + z.modul());
