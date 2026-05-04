let imgs = [];
let x = 0;
let w = 1000;
let h = 400;
let som;
let grito;
let blood;
let man;
let blackness;
let anastacia;
let vo1;
let vo2;
let mostrarBlood = false;
let bloodFrame = 0;
let mostrarMan = false;
let manFrame = 0;
let mostrarBlackness = false;
let blacknessFrame = 0;
let mostrarAnastacia = false;
let anastaciaFrame = 0;
let pontos = [];
let som1, som2, som3, som4, som5;

class Ponto {
  constructor(px, py, texto, som) {
    this.px = px;
    this.py = py;
    this.texto = texto;
    this.aberto = false;
    this.som = som;
  }

  display() {
    fill(255, 0, 0);
    noStroke();
    circle(this.px + x, this.py, 50);
    if (this.aberto) {
      fill(255, 255, 0);
      textSize(20);
      textWrap(WORD);
      text(this.texto, this.px + x + 10, this.py + 50, 200);
    }
  }

  checarClique() {
    let d = dist(mouseX, mouseY, this.px + x, this.py);
    if (d < 20) {
      this.aberto = true;
      if (this.som != null) {
        if (this.som.isPlaying() == false) {
          this.som.play();
        }
      }
    }
  }
}

function preload() {
  imgs[0] = loadImage("1.jpeg");
  imgs[1] = loadImage("2.jpeg");
  imgs[2] = loadImage("3.jpeg");
  imgs[3] = loadImage("4.png");
  imgs[4] = loadImage("5.jpeg");
  imgs[5] = loadImage("6.jpeg");
  imgs[6] = loadImage("7.jpeg");
  imgs[7] = loadImage("8.png");
  vo1 = loadImage("vo1.png");
  vo2 = loadImage("vo2.jpeg");
  anastacia = loadImage("anastacia.png");
  man = loadImage("man.png");
  blackness = loadImage("blackness.png");
  blood = loadImage("blood.png");
  som = loadSound("music.aac");
  grito = loadSound("grito.mp3");
  som1 = loadSound("som1.mp3");
  som2 = loadSound("som2.mp3");
  som3 = loadSound("som3.mp3");
  som4 = loadSound("som4.mp3");
  som5 = loadSound("som5.mp3");
}

function setup() {
  w = imgs[0].width;
  h = imgs[0].height;
  createCanvas(w * 9, h);
  som.loop();

  pontos.push(new Ponto(100, 150, "Africa was super rich in culture, resources, and good people"));
  pontos.push(new Ponto(300, 400, "African people used to live in organized kingdoms, having technology, health and freedom"));
  pontos.push(new Ponto(500, 200, "Portugal began its incursion into Africa in 1415 with the conquest of Ceuta in Morocco"));
  pontos.push(new Ponto(700, 350, "The Atlantic slave trade began, the white man destroyed everything Africa had"));
  pontos.push(new Ponto(900, 180, "Million of Africans where taken from their land"));
  pontos.push(new Ponto(1100, 420, "SLAVERY, the ships were the horror"));
  pontos.push(new Ponto(1300, 250, "It is estimated that 1.8 to over 2 million African people died during the Middle Passage alone"));
  pontos.push(new Ponto(1500, 380, "The slavery lasts 300 years"));
  pontos.push(new Ponto(2000, 900, "The sharks on the ocean changed their route just to eat more people", som1));
  pontos.push(new Ponto(2050, 300, "Poor food, lack of sanitation and violent punishments given by the crew meant many died during the journey", som2));
  pontos.push(new Ponto(2800, 600, "The air was putrid and hot, and that illness was rife", som3));
  pontos.push(new Ponto(3500, 360, "Far away from home", som4));
  pontos.push(new Ponto(3000, 950, "The journey could take up to 12 weeks in horrific conditions", som5));
  pontos.push(new Ponto(3600, 800, "Life in Brazil was just as difficult and involved a lot of struggle"));
  pontos.push(new Ponto(4000, 700, "Upon arrival, enslaved people were treated as merchandise, often forced to abandon their African names for Portuguese ones"));
  pontos.push(new Ponto(4300, 600, "Enslaved people were key to Brazil's economy, working on sugar plantations, in gold/diamond mining (1690s), and coffee plantations"));
  pontos.push(new Ponto(3999, 350, "Sexual encounters were rarely consensual; they were acts of cowardly crossing of blood"));
}

function draw() {
  background(0);

  x = x - 0.5;
  if (x < -w * imgs.length) {
    x = 0;
  }

  for (let i = 0; i < imgs.length; i++) {
    image(imgs[i], x + i * w, 0);
  }

  for (let i = 0; i < pontos.length; i++) {
    pontos[i].display();
  }

  // texto na imagem 6
 fill(255, 255, 0);
  textSize(35);
  text("CLICK ON THE DOTS TO UNFOLD THE TRUE STORY", x + 0 * w + w / 4, height / 15, 400);
  
  fill(255, 0, 0);
  textSize(65);
  textAlign(CENTER);
  textWrap(WORD);
  text("My message to the future:     WHAT IF THIS HISTORY NEVER HAPPENED?", x + 6 * w + w / 4, height / 4, 400);

  // texto e imagens no fundo preto apos imagem 7
  fill(255, 0, 0);
  textSize(30);
  textAlign(CENTER);
  textWrap(WORD);
  text("Racionais MC’s every time they will sing Negro Drama they say: This is for you that did not became shark food this is not a casual sentence, this sentence carries an important meaning:According to Laurentino Gomes almost 12 million African people were stolen from their lands, but only 10 million arrived in the Americas alive. Meaning that 2 million died during the journey, approximately 14 people being thrown on the ocean for 350 years. So many people that the sharks changed their routes to follow the ships, because of the blood and bodies on the ocean.", x + 9 * w + w / 4, height / 4, 400);
  image(anastacia, x + 10 * w + 100, height / 2 - 100, 200, 200);
  image(man, x + 10 * w + 350, height / 2 - 100, 200, 200);
  
   fill(255, 0, 0);
  textSize(30);
  textAlign(CENTER);
  textWrap(WORD);
  text("BECAUSE THIS WOMAN SURVIVED, I CAN TELL THIS STORY                  FOR MEMORY AND REPARATION             CLEUZA NEGESKI ", x + 10 * w + w / 4, height / 4, 400);
 image(vo1, x + 10 * w + 100, height / 2 - 100, 400, 500);
image(vo2, x + 10 * w + 350, height / 2 - 100, 400, 500);  

  if (mostrarBlood) {
    image(blood, 0, 0, width, height);
    if (frameCount - bloodFrame > 80) {
      mostrarBlood = false;
    }
  }
  if (mostrarMan) {
    image(man, width/2 - 150, height/2 - 200, 300, 400);
    if (frameCount - manFrame > 80) {
      mostrarMan = false;
    }
  }
    if (mostrarBlackness) {
    image(blackness, width/2 - 150, height/2 - 200, 300, 400);
    if (frameCount - blacknessFrame > 80) {
      mostrarBlackness = false;
    }
  }
   if (mostrarAnastacia) {
    image(anastacia, width/2 - 150, height/2 - 200, 300, 400);
    if (frameCount - anastaciaFrame > 80) {
      mostrarAnastacia = false;
    }
  }
}

function mousePressed() {
  for (let i = 0; i < pontos.length; i++) {
    pontos[i].checarClique();

    if (i == 4) {
      let d = dist(mouseX, mouseY, pontos[i].px + x, pontos[i].py);
      if (d < 20) {
        mostrarBlood = true;
        bloodFrame = frameCount;
        grito.play();
      }
    }
    if (i == 5) {
      let d = dist(mouseX, mouseY, pontos[i].px + x, pontos[i].py);
      if (d < 20) {
        mostrarBlood = true;
        bloodFrame = frameCount;
        grito.play();
      }
    }
    if (i == 13) {
      let d = dist(mouseX, mouseY, pontos[i].px + x, pontos[i].py);
      if (d < 20) {
        mostrarMan = true;
        manFrame = frameCount;
      }
    }
    if (i == 14) {
      let d = dist(mouseX, mouseY, pontos[i].px + x, pontos[i].py);
      if (d < 20) {
        mostrarBlackness = true;
        blacknessFrame = frameCount;
      }
    }
    if (i == 15) {
      let d = dist(mouseX, mouseY, pontos[i].px + x, pontos[i].py);
      if (d < 20) {
        mostrarAnastacia = true;
        anastaciaFrame = frameCount;
      }
    }
  }
}