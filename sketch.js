

const assets = [
  'images/0020ed06cc5e94963931e363add69ffd.png',
  'images/34b534cacb1682a15fcaa9c504a116d3.png',
  'images/38520f361f011abc0fbcea4da1286f2b.png',
  'images/4186a831f9f482df2c191fd7e1f88ec6.png',
  'images/6826ea7caa09af962dba0fb8a94ecc31.png',
  'images/6e821094615c189c0420f51e5c73da93 copy 2.png',
  'images/6e821094615c189c0420f51e5c73da93 copy.png',
  'images/6e821094615c189c0420f51e5c73da93.png',
  'images/914ad1939e473497e1ad9b34b3d47e96.png',
  'images/c6bf4e725b03ad4a6264b0f186a336b7.png',
  'images/c84c9b2e646ce32e716e355d51bdd1bc.png',
  'images/d29336136d51b85be2b0316d70ab599d.png',
  'images/dcf958f4e0a68008b2b5c09ff01ae140.png',
  'images/pngimg.com - ghostface_PNG11.png'
];

let imgs = [];
let seedVal = 0;

function preload() {
  for (let i = 0; i < assets.length; i++) {
    const p = assets[i];
    try {
      loadImage(encodeURI(p), img => { imgs[i] = img; }, err => { console.warn('Failed to load', p); imgs[i] = null; });
    } catch (e) {
      console.warn('Exception loading', p, e);
      imgs[i] = null;
    }
  }
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  seedVal = Math.floor(Date.now() % 1000000);
  randomSeed(seedVal);
  noiseSeed(seedVal + 1);

  noLoop();
  drawCollage();
}

function draw() {
}

function drawCollage() {
  const top = color(250, 248, 245);
  const bottom = color(235, 230, 240);
  for (let y = 0; y < height; y++) {
    const inter = map(y, 0, height, 0, 1);
    stroke(lerpColor(top, bottom, inter));
    line(0, y, width, y);
  }

  
  noStroke();
  for (let i = 0; i < 6; i++) {
    fill(random(220, 255), random(200, 240), random(200, 245), 28);
    ellipse(random(width), random(height), random(120, 420));
  }

  
  const usable = imgs.filter(i => i && i.width);

  if (usable.length === 0) {
    fill(60);
    textAlign(CENTER, CENTER);
    textSize(18);
    text('No images found in images/\nCopy your PNGs into the project images folder', width/2, height/2 - 20);
    textSize(13);
    text("Click to retry loading • press S to save the canvas", width/2, height/2 + 30);
    return;
  }

  
  const count = Math.max(1, Math.min(6, Math.floor(random(3, usable.length + 1))));
  const picked = shuffle(usable).slice(0, count);

  imageMode(CENTER);
  for (let i = 0; i < picked.length; i++) {
    const img = picked[i];
    push();
    const x = random(width * 0.12, width * 0.88);
    const y = random(height * 0.12, height * 0.88);
    translate(x, y);
    
    rotate(random(-PI/3, PI/3));
  
    const s = random(0.25, 1.3);
    const w = img.width * s;
    const h = img.height * s;

    
    noStroke();
    fill(0, 40);
    ellipse(6, 6, Math.min(w, 360), Math.min(h, 260));

    
    const blendChoices = [BLEND, MULTIPLY, SCREEN];
    const bm = random(blendChoices);
    if (bm === MULTIPLY) blendMode(MULTIPLY);
    else if (bm === SCREEN) blendMode(SCREEN);
    else blendMode(BLEND);

    
    if (random() < 0.6) {
      const tc = color(random(200, 255), random(180, 240), random(180, 245), random(110, 200));
      tint(tc);
    } else {
      noTint();
    }

    image(img, 0, 0, w, h);

  
  blendMode(BLEND);
  noTint();

    pop();
  }

  push();
  for (let i = 0; i < 140; i++) {
    stroke(0, 8);
    strokeWeight(random(0.3, 1));
    point(random(width), random(height));
  }
  pop();

  
  push();
  noFill();
  for (let r = 0; r < 90; r += 10) {
    stroke(0, map(r, 0, 80, 6, 48));
    strokeWeight(r / 14);
    rect(r / 2, r / 2, width - r, height - r);
  }
  pop();

  
  noStroke();
  fill(30);
  textSize(12);
  textAlign(LEFT, BOTTOM);
  text(`Images: ${picked.length}   Click to regenerate   •   press S to save`, 8, height - 8);
}

function mousePressed() {

  drawCollage();
}

function keyPressed() {
  if (key === 's' || key === 'S') saveCanvas('collage', 'png');
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  drawCollage();
}

