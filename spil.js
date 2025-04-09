window.addEventListener("load", sidenVises);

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
  //skriv point og liv ud
  document.querySelector("#points").textContent = points;
  document.querySelector("#liv").textContent = liv;
  //Start timer -animation
  //Random position og random delay
  //Start fald -animationer på elementer
  document.querySelector("#frikadelle1_container").classList.add("fald", "pos1");
  document.querySelector("#BMO1_container").classList.add("fald", "pos2");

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
  //ny random position

  //genstart fald animation
  document.querySelector("#frikadelle1_container").classList = "";
  document.querySelector("#frikadelle1_sprite").classList = "";
  document.querySelector("#frikadelle1_container").offsetLeft;
  document.querySelector("#frikadelle1_container").classList.add("fald");
}

function frikadelleFaldkReset() {
  //mist et point
  points--;
  //skriv point ud
  document.querySelector("#points").textContent = points;
  //vis element igen
  //ny random position
  document.querySelector("#frikadelle1_container").classList.add("pos3");
  //genstart fald animation
  document.querySelector("#frikadelle1_container").classList.add("fald");
}

function clickBmo() {
  //mist et liv
  liv--;
  //skriv liv ud
  document.querySelector("#liv").textContent = liv;
  //afspil lyd bad
  //bmoForsvind -animation færdig
  document.querySelector("#BMO1_sprite").classList.add("forsvind");
  //ingen liv tilbage
}

function bmoReset() {
  document.querySelector("#BMO1_container").classList = "";
  document.querySelector("#BMO1_sprite").classList = "";
  document.querySelector("#BMO1_container").offsetLeft;
  //vis element igen
  //ny random position
  document.querySelector("#BMO1_container").classList.add("pos1");
  //genstart fald animation
  document.querySelector("#BMO1_container").classList.add("fald");
}

function stopSpillet() {
  //fjern alle animationer
  //fjern alle eventListerner-ere
  //ingen liv tilbage
  //under 10 point
  //over eller lig med 10 point
}

function gameOver() {
  //vis gameover tekst
  //klik på spil_igen
}

function levelComplete() {
  //vis levelcomplete skærm
  //klik på spil_igen
}
