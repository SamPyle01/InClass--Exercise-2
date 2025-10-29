let data;
let img = [];
let url = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRBu9vTVQHndqe4P3K6qgtcv6o4plDl0YHVjjJ0C2P-tYeFdZ72ac7bmW-y71UAupTzL6sRpOagQQwI/pub?gid=0&single=true&output=csv";

function preload() {
  data = loadTable(url, 'csv', 'header');
  img = loadImage(`Takis.png`);
  img2 = loadImage(`nacho-cheese 2024.png`);
  img3 = loadImage(`Ruffles.png`);
  img4 = loadImage(`quest-nacho-cheese.webp`);
  img5 = loadImage(`cheetos.png`);
  bg = loadImage(`wall of chips .jpg`);
}

function setup() {
  createCanvas(400, 600);
}

function draw() {
   background(0);

  
  tint(255, 40); 
  image(bg, 0, 0, width, height);
  noTint(); 
  

  image(img, 8, 345, 110, 100);
  image(img2, 25, 55, 75, 85);
  image(img3, 28, 450, 68, 90);
  image(img4, 20, 155, 85, 82);
  image(img5, 28, 250, 70, 90);

  


  if (data) {

    let numRows = data.getRowCount();
    let calories = data.getColumn("Calories");
     let carbs = data.getColumn("Carbs");
    let name = data.getColumn("Food");

    for(let i = 0; i < numRows; i++) {
      let x = 100;
      let y = 100 + i * 100;
      let wCal = calories[i] / 3; 
      let wCarb = carbs[i];
      let h = 10;

      
      noStroke();
      fill(255, 150, 0);
      rect(x, y, wCal, h);

      
      fill(100, 200, 255);
      rect(x + wCal + 5, y, wCarb, h);


      
      fill(255);
      textAlign(LEFT);
      textSize(14);
      text(name[i], x, y - 5);

      
      textSize(10);
      fill(255, 200);
      text("Cal", x, y + 20);
      text("Carb", x + wCal + 5, y + 20);

      textAlign(CENTER);
      textSize(18);
      text("Sam's Favorite Chips", width/2, 38) 
    }
}
}
