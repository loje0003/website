window.addEventListener("load", sidenVises);

//Variabel der viser hvor lang tid der er igen...
let tid;
//Variabel som indeholder timeren (så vi senere kan slette den)
let minTimer;

function sidenVises() {
  console.log("sidenVises");
  //skjul andre skærme
  //vis start skærm
  //klik på startknap
  StartSpil();
}

function ForklaringVises() {
  console.log("ForklaringVises");
  //skjul andre skærme
  //vis skærm med regler
  //klik på spilknap
}

function StartSpil() {
  console.log("StartSpil");
  //skjul andre skærme
  //nulstil point og lyd
  points = 0;
  liv = 3;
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
  document.querySelector("#frikadelle1_container").classList.add("pos" + nyRand(6), "delay" + nyRand(6));
  document.querySelector("#BMO1_container").classList.add("pos" + nyRand(6), "delay" + nyRand(6));
  //Start fald -animationer på elementer
  document.querySelector("#frikadelle1_container").classList.add("fald");
  document.querySelector("#BMO1_container").classList.add("fald");

  //klik på frikadelle
  document.querySelector("#frikadelle1_sprite").addEventListener("mousedown", clickFrikadelle);

  //frikadelle_fald-animation kørt en gang
  document.querySelector("#frikadelle1_container").addEventListener("animationiteration", frikadelleClickReset);
  document.querySelector("#frikadelle1_container").addEventListener("animationiteration", frikadelleFaldkReset);

  //klik på bmo
  document.querySelector("#BMO1_sprite").addEventListener("mousedown", clickBmo);
  //bmo_fald-animation kørt en gang
  document.querySelector("#BMO1_container").addEventListener("animationiteration", bmoReset);
  //timer-animation færdig
}

function clickFrikadelle() {
  //få et point
  points++;
  //skriv point ud
  document.querySelector("#points").textContent = points;
  //Afspil lyd good
  //Start frikadelleForsvind -animation
  document.querySelector("#frikadelle1_sprite").classList.add("forsvind");
  //frikadelleForsvind -animation færdig
  document.querySelector("#frikadelle1_container").addEventListener("animationend", frikadelleClickReset);
}

function frikadelleClickReset() {
  //vis element igen
  document.querySelector("#frikadelle1_container").classList = "";
  document.querySelector("#frikadelle1_sprite").classList = "";
  document.querySelector("#frikadelle1_container").offsetLeft;
  //ny random position
  document.querySelector("#frikadelle1_container").classList.add("pos" + nyRand(6), "delay" + nyRand(6));
  //genstart fald animation
  document.querySelector("#frikadelle1_container").classList.add("fald");
}

function frikadelleFaldkReset() {
  //mist et point
  points--;
  //skriv point ud
  document.querySelector("#points").textContent = points;
  //vis element igen
  document.querySelector("#frikadelle1_container").classList = "";
  document.querySelector("#frikadelle1_sprite").classList = "";
  document.querySelector("#frikadelle1_container").offsetLeft;
  //ny random position
  document.querySelector("#frikadelle1_container").classList.add("pos" + nyRand(6), "delay" + nyRand(6));
  //genstart fald animation
  document.querySelector("#frikadelle1_container").classList.add("fald");
}

function clickBmo() {
  //mist et liv

  //skriv liv ud
  document.querySelector("#liv" + liv).classList.add("gray");
  liv--;
  //afspil lyd bad
  //Start bmoForsvind -animation
  document.querySelector("#BMO1_sprite").classList.add("forsvind");
  //bmoForsvind -animation færdig
  document.querySelector("#BMO1_container").addEventListener("animationend", bmoReset);

  //ingen liv tilbage
}

function bmoReset() {
  document.querySelector("#BMO1_container").classList = "";
  document.querySelector("#BMO1_sprite").classList = "";
  document.querySelector("#BMO1_container").offsetLeft;
  //vis element igen
  //ny random position
  document.querySelector("#BMO1_container").classList.add("pos" + nyRand(6), "delay" + nyRand(6));
  //genstart fald animation
  document.querySelector("#BMO1_container").classList.add("fald");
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
  //fjern alle eventListerner-ere
  //ingen liv tilbage
  //under 10 point
  //over eller lig med 10 point
}

function gameOver() {
  //vis gameover skærm
  //klik på spil_igen
}

function levelComplete() {
  //vis levelcomplete skærm
  //klik på spil_igen
}

function nyRand(max) {
  return Math.floor(Math.random() * max) + 1;
}
