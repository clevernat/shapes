// PROJECT 1: SHAPE PATTERN MAKER
// Click to create different shapes based on mouse position

// Variables for shape tracking
let shapesList = [];
let currentShape = 0; // 0=circle, 1=square, 2=triangle, 3=rectangle, 4=ellipse, 5=line, 6=pentagon, 7=hexagon, 8=star, 9=arc
let shapeSize = 50;
let score = 0;

// Setup function runs once
function setup() {
  createCanvas(600, 400);
  background(240);
  drawInstructions();
}

// Draw function runs continuously
function draw() {
  // Only redraw when needed (on mouse click)
}

// Function to draw instructions
function drawInstructions() {
  fill(0);
  textSize(16);
  textAlign(LEFT);
  text("Press 1=Circle, 2=Square, 3=Triangle, 4=Rectangle", 10, 20);
  text("Press C to clear screen", 10, 40);
  text("Click anywhere to draw shapes!", 10, 60);
  text("Shapes created: " + score, 10, height - 20);
}

// Function called when mouse is pressed
function mousePressed() {
  // Check if click is in drawing area (below instructions)
  if (mouseY > 80) {
    drawShapeAtMouse();
    score = score + 1; // Increment score using operator
    
    // Redraw background and instructions
    background(240);
    drawInstructions();
    redrawAllShapes();
  }
}

// Function to draw shape at mouse position
function drawShapeAtMouse() {
  // Store shape information
  let newShape = {
    x: mouseX,
    y: mouseY,
    type: currentShape,
    size: shapeSize
  };
  
  shapesList.push(newShape);
  
  // Draw the shape using conditional statements
  if (currentShape === 0) {
    drawCircleShape(mouseX, mouseY);
  } else if (currentShape === 1) {
    drawSquareShape(mouseX, mouseY);
  } else if (currentShape === 2) {
    drawTriangleShape(mouseX, mouseY);
  } else if (currentShape === 3) {
    drawRectangleShape(mouseX, mouseY);
  }
}

// Function to draw a circle
function drawCircleShape(x, y) {
  fill(255, 100, 100);
  stroke(200, 0, 0);
  strokeWeight(3);
  circle(x, y, shapeSize);
}

// Function to draw a square
function drawSquareShape(x, y) {
  fill(100, 255, 100);
  stroke(0, 200, 0);
  strokeWeight(3);
  rectMode(CENTER);
  square(x, y, shapeSize);
}

// Function to draw a triangle
function drawTriangleShape(x, y) {
  fill(100, 100, 255);
  stroke(0, 0, 200);
  strokeWeight(3);
  triangle(x, y - shapeSize/2, x - shapeSize/2, y + shapeSize/2, x + shapeSize/2, y + shapeSize/2);
}

// Function to draw a rectangle
function drawRectangleShape(x, y) {
  fill(255, 255, 100);
  stroke(200, 200, 0);
  strokeWeight(3);
  rectMode(CENTER);
  rect(x, y, shapeSize * 1.5, shapeSize);
}

// Function to redraw all shapes
function redrawAllShapes() {
  for (let i = 0; i < shapesList.length; i = i + 1) {
    let s = shapesList[i];
    
    // Use conditional to draw correct shape type
    if (s.type === 0) {
      drawCircleShape(s.x, s.y);
    } else if (s.type === 1) {
      drawSquareShape(s.x, s.y);
    } else if (s.type === 2) {
      drawTriangleShape(s.x, s.y);
    } else if (s.type === 3) {
      drawRectangleShape(s.x, s.y);
    }
  }
}

// Function called when key is pressed
function keyPressed() {
  // Use conditional statements to change shape type
  if (key === '1') {
    currentShape = 0;
    showShapeSelected("Circle");
  } else if (key === '2') {
    currentShape = 1;
    showShapeSelected("Square");
  } else if (key === '3') {
    currentShape = 2;
    showShapeSelected("Triangle");
  } else if (key === '4') {
    currentShape = 3;
    showShapeSelected("Rectangle");
  } else if (key === 'c' || key === 'C') {
    // Clear everything
    shapesList = [];
    score = 0;
    background(240);
    drawInstructions();
  }
}

// Function to show which shape is selected
function showShapeSelected(shapeName) {
  background(240);
  drawInstructions();
  redrawAllShapes();
  
  // Show selected shape
  fill(0, 150, 0);
  textSize(20);
  textAlign(CENTER);
  text("Selected: " + shapeName, width / 2, height - 20);
}