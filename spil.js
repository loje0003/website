window.addEventListener("load", sidenVises);

let tid;
let minTimer;
let speed;

const frikadelle1 = document.querySelector("#frikadelle1_container");
const BMO1 = document.querySelector("#BMO1_container");

function sidenVises() {
  console.log("sidenVises");
  //skjul andre skærme
  document.querySelector("#regler").classList.add("hide");
  document.querySelector("#game_over").classList.add("hide");
  document.querySelector("#level_complete").classList.add("hide");
  //vis start skærm
  document.querySelector("#start").classList.remove("hide");
  //klik på startknap
  document.querySelector("#start_knap").addEventListener("click", ForklaringVises);
}

function ForklaringVises() {
  console.log("ForklaringVises");
  //skjul andre skærme
  document.querySelector("#start").classList.add("hide");
  document.querySelector("#game_over").classList.add("hide");
  document.querySelector("#level_complete").classList.add("hide");
  //vis skærm med regler
  document.querySelector("#regler").classList.remove("hide");
  //klik på spilknap
  document.querySelector("#spil_knap").addEventListener("click", StartSpil);
}

function StartSpil() {
  console.log("StartSpil");
  //skjul andre skærme
  document.querySelector("#start").classList.add("hide");
  document.querySelector("#game_over").classList.add("hide");
  document.querySelector("#level_complete").classList.add("hide");
  document.querySelector("#regler").classList.add("hide");
  //nulstil point, liv, speed og lyd
  points = 0;
  liv = 3;
  speed = "speed1";

  document.querySelector("#liv1").classList.remove("gray");
  document.querySelector("#liv2").classList.remove("gray");
  document.querySelector("#liv3").classList.remove("gray");

  //skriv point og liv ud
  document.querySelector("#points").textContent = points;

  //Start timer -animation
  //Sætter start-tiden til 10 sekunder og udskriver tiden
  tid = 60;
  document.querySelector("#vis_tid").textContent = tid;

  //skjuler genstart knappen

  //Går til funktionen startTimer
  startTimer();

  //Random position og random delay
  frikadelle1.classList.add("pos" + nyRand(6), "delay" + nyRand(6));
  BMO1.classList.add("pos" + nyRand(6), "delay" + nyRand(6));
  //Start fald -animationer på elementer
  frikadelle1.classList.add("fald", speed);
  BMO1.classList.add("fald", speed);

  //klik på frikadelle
  frikadelle1.firstElementChild.addEventListener("mousedown", clickFrikadelle);

  //frikadelle_fald-animation kørt en gang
  frikadelle1.addEventListener("animationiteration", frikadelleClickReset);
  frikadelle1.addEventListener("animationiteration", frikadelleFaldkReset);

  //klik på bmo
  BMO1.firstElementChild.addEventListener("mousedown", clickBmo);
  //bmo_fald-animation kørt en gang
  BMO1.addEventListener("animationiteration", bmoReset);
  //timer-animation færdig
}

function clickFrikadelle() {
  //få et point
  points++;
  //skriv point ud
  document.querySelector("#points").textContent = points;

  //hvis der er 4 point så skal speed gå hurtigere
  if (points >= 18) {
    speed = "speed4";
    console.log("speed er på " + speed);
  } else if (points >= 12) {
    speed = "speed3";
    console.log("speed er på " + speed);
  } else if (points >= 6) {
    speed = "speed2";
    console.log("speed er på " + speed);
  }
  //Afspil lyd good

  if (Math.random() < 0.33) {
    document.querySelector("#god_01").volume = 0.5;
    document.querySelector("#god_01").currentTime = 0;
    document.querySelector("#god_01").play();
  } else if (Math.random() < 0.66) {
    document.querySelector("#god_02").volume = 0.5;
    document.querySelector("#god_02").currentTime = 0;
    document.querySelector("#god_02").play();
  } else {
    document.querySelector("#god_03").volume = 0.5;
    document.querySelector("#god_03").currentTime = 0;
    document.querySelector("#god_03").play();
  }
  //Start frikadelleForsvind -animation
  frikadelle1.firstElementChild.classList.add("forsvind");
  //frikadelleForsvind -animation færdig
  frikadelle1.addEventListener("animationend", frikadelleClickReset);
}

function frikadelleClickReset() {
  //vis element igen
  frikadelle1.classList = "";
  frikadelle1.firstElementChild.classList = "";
  frikadelle1.offsetLeft;
  //ny random position
  frikadelle1.classList.add("pos" + nyRand(6), "delay" + nyRand(6));
  //genstart fald animation
  frikadelle1.classList.add("fald", speed);
}

function frikadelleFaldkReset() {
  //mist et point
  points--;
  //skriv point ud
  document.querySelector("#points").textContent = points;
  //vis element igen
  frikadelle1.classList = "";
  frikadelle1.firstElementChild.classList = "";
  frikadelle1.offsetLeft;
  //ny random position
  frikadelle1.classList.add("pos" + nyRand(6), "delay" + nyRand(6));
  //genstart fald animation
  frikadelle1.classList.add("fald", speed);
}

function clickBmo() {
  //mist et liv
  //skriv liv ud
  document.querySelector("#liv" + liv).classList.add("gray");
  liv--;
  //afspil lyd bad
  if (Math.random() < 0.33) {
    document.querySelector("#bad_01").volume = 0.5;
    document.querySelector("#bad_01").currentTime = 0;
    document.querySelector("#bad_01").play();
  } else {
    document.querySelector("#bad_02").volume = 0.5;
    document.querySelector("#bad_02").currentTime = 0;
    document.querySelector("#bad_02").play();
  }
  //Start bmoForsvind -animation
  BMO1.firstElementChild.classList.add("forsvind");
  //bmoForsvind -animation færdig
  BMO1.addEventListener("animationend", bmoReset);

  //ingen liv tilbage
  if (liv == 0) {
    console.log("der er 0 liv tilbage");
    stopSpillet();
  }
}

function bmoReset() {
  BMO1.classList = "";
  BMO1.firstElementChild.classList = "";
  BMO1.offsetLeft;
  //vis element igen
  //ny random position
  BMO1.classList.add("pos" + nyRand(6), "delay" + nyRand(6));
  //genstart fald animation
  BMO1.classList.add("fald", speed);
}
function startTimer() {
  console.log("startTimer");

  //Hvis der er tid tilbage, startes timeren som kalder funktionen udskrivTid() efter 1 sekund
  if (tid > 0) {
    minTimer = setTimeout(udskrivTid, 1000);
  }
}
function udskrivTid() {
  console.log("udskrivTid");

  //Trækker 1 fra samlet tid (nedskriver tiden med 1 sekund)
  tid--;
  console.log("tid: " + tid);

  //Udskriver tiden til #vis_tid
  document.querySelector("#vis_tid").textContent = tid;

  //Hvis der er mere tid, sættes en ny timer i gang
  //Hvis der ikke er mere tid, så stoppes spillet
  if (tid > 0) {
    startTimer();
  } else {
    stopSpillet();
  }
}

function stopSpillet() {
  console.log("stopSpillet");
  //fjern alle animationer
  frikadelle1.classList = "";
  frikadelle1.firstElementChild.classList = "";

  BMO1.classList = "";
  BMO1.firstElementChild.classList = "";
  //fjern alle eventListerner-ere
  frikadelle1.firstElementChild.removeEventListener("mousedown", clickFrikadelle);
  frikadelle1.removeEventListener("animationiteration", frikadelleClickReset);
  frikadelle1.removeEventListener("animationiteration", frikadelleFaldkReset);
  frikadelle1.removeEventListener("animationend", frikadelleClickReset);

  BMO1.firstElementChild.removeEventListener("mousedown", clickBmo);
  BMO1.removeEventListener("animationiteration", bmoReset);
  BMO1.removeEventListener("animationend", bmoReset);

  //timer-animation færdig
  clearTimeout(minTimer);

  //ingen liv tilbage
  //under 10 point
  //over eller lig med 10 point
  if (liv <= 0) {
    gameOver();
  } else if (points >= 10) {
    levelComplete();
  } else {
    gameOver();
  }
}

function gameOver() {
  console.log("gameOver");
  //vis gameover skærm
  document.querySelector("#game_over").classList.remove("hide");
  //klik på spil_igen
  document.querySelector("#spil_igen_knap1").addEventListener("click", StartSpil);
}

function levelComplete() {
  console.log("levelComplete");
  //vis levelcomplete skærm
  document.querySelector("#level_complete").classList.remove("hide");
  //klik på spil_igen
  document.querySelector("#spil_igen_knap2").addEventListener("click", StartSpil);
}

function nyRand(max) {
  return Math.floor(Math.random() * max) + 1;
}
