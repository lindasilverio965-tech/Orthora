const threeWords=[
  ["Accommodation",["Accomodation","Acommodation","Accomodationn"]],
  ["Definitely",["Definately","Definitly","Definetely"]],
  ["Separate",["Seperate","Sepparate","Seperrate"]],
  ["Necessary",["Neccessary","Necesary","Neccesary"]],
  ["Embarrassment",["Embarassment","Embarrasment","Embarasment"]]
];

const hangmanWords=["QUESTIONNAIRE","MILLENNIUM","PRIVILEGE","PRONUNCIATION","MAINTENANCE"];
const huntWords=["RECOMMEND","OCCURRENCE","RESTAURANT","ENVIRONMENT","GOVERNMENT"];
const missingWords=["CONSCIENCE","RHYTHM","ENTREPRENEUR","GUARANTEE","CONVENIENCE"];

function shuffle(a){return [...a].sort(()=>Math.random()-.5)}

function showGame(id){
  document.querySelectorAll(".game").forEach(x=>x.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  if(id==="threeWrong")startThree();
  if(id==="hangman")startHangman();
  if(id==="wordHunt")startHunt();
  if(id==="missing")startMissing();
}

/* 3 WRONG 1 RIGHT */
let threeIndex=0,threeAnswered=false;
function startThree(){threeIndex=0;loadThree()}
function loadThree(){
  threeAnswered=false;
  const [correct,wrong]=threeWords[threeIndex];
  document.getElementById("threeProgress").textContent=`Word ${threeIndex+1} of 5`;
  document.getElementById("threeResult").textContent="";
  const box=document.getElementById("threeChoices"); box.innerHTML="";
  shuffle([correct,...wrong]).forEach(choice=>{
    const b=document.createElement("button");b.textContent=choice;
    b.onclick=()=>{
      if(threeAnswered)return;
      threeAnswered=true;
      if(choice===correct){
        b.classList.add("correct");
        document.getElementById("threeResult").textContent="✅ Correct!";
      }else{
        b.classList.add("wrong");
        document.getElementById("threeResult").textContent=`❌ Correct answer: ${correct}`;
        [...box.children].forEach(x=>{if(x.textContent===correct)x.classList.add("correct")});
      }
    };
    box.appendChild(b);
  });
}
function nextThree(){
  if(threeIndex<4){threeIndex++;loadThree()}
  else document.getElementById("threeResult").textContent="🎉 You completed all 5 words!";
}

/* HANGMAN */
let hangIndex=0,currentHang="",guessed=[],wrong=0,hangDone=false;
function startHangman(){hangIndex=0;loadHangman()}
function loadHangman(){
  currentHang=hangmanWords[hangIndex];guessed=[];wrong=0;hangDone=false;
  document.getElementById("hangProgress").textContent=`Word ${hangIndex+1} of 5`;
  document.getElementById("hangResult").textContent="";
  updateHang();makeKeyboard();
}
function updateHang(){
  document.getElementById("hangWord").textContent=currentHang.split("").map(x=>guessed.includes(x)?x:"_").join(" ");
  document.getElementById("wrongGuesses").textContent=wrong;
}
function makeKeyboard(){
  const box=document.getElementById("keyboard");box.innerHTML="";
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(letter=>{
    const b=document.createElement("button");b.textContent=letter;
    b.onclick=()=>guessHang(letter,b);box.appendChild(b);
  });
}
function guessHang(letter,b){
  if(hangDone)return;b.disabled=true;
  if(currentHang.includes(letter))guessed.push(letter);else wrong++;
  updateHang();
  const won=currentHang.split("").every(x=>guessed.includes(x));
  if(won){hangDone=true;document.getElementById("hangResult").textContent="🎉 Correct!";}
  else if(wrong>=6){hangDone=true;document.getElementById("hangResult").textContent=`❌ The word was ${currentHang}.`;}
}
function nextHangman(){
  if(hangIndex<4){hangIndex++;loadHangman()}
  else document.getElementById("hangResult").textContent="🎉 You completed all 5 words!";
}

/* WORD HUNT */
let huntIndex=0,huntWord="",huntSelected="",huntLocked=false;
function startHunt(){huntIndex=0;loadHunt()}
function loadHunt(){
  huntWord=huntWords[huntIndex];huntSelected="";huntLocked=false;
  document.getElementById("huntProgress").textContent=`Word ${huntIndex+1} of 5`;
  document.getElementById("huntTarget").textContent=huntWord;
  document.getElementById("huntSelected").textContent="";
  document.getElementById("huntResult").textContent="";
  const letters=shuffle(huntWord.split("").concat(
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").slice(0,25-huntWord.length)
  ));
  const grid=document.getElementById("huntGrid");grid.innerHTML="";
  letters.forEach((letter,i)=>{
    const cell=document.createElement("div");cell.className="letter";cell.textContent=letter;
    cell.onclick=()=>{
      if(huntLocked||cell.classList.contains("selected"))return;
      cell.classList.add("selected");huntSelected+=letter;
      document.getElementById("huntSelected").textContent=huntSelected;
      if(huntSelected===huntWord){
        huntLocked=true;document.getElementById("huntResult").textContent="🎉 Correct! You found the word!";
      }else if(huntSelected.length>=huntWord.length){
        document.getElementById("huntResult").textContent="❌ Wrong order. Try again or press Clear.";
      }
    };grid.appendChild(cell);
  });
}
function clearHunt(){
  huntSelected="";
  document.getElementById("huntSelected").textContent="";
  document.getElementById("huntResult").textContent="";
  document.querySelectorAll("#huntGrid .letter").forEach(x=>x.classList.remove("selected"));
}
function nextHunt(){
  if(huntIndex<4){huntIndex++;loadHunt()}
  else document.getElementById("huntResult").textContent="🎉 You completed all 5 words!";
}

/* MISSING LETTERS */
let missingIndex=0,currentMissing="";
function startMissing(){missingIndex=0;loadMissing()}
function loadMissing(){
  currentMissing=missingWords[missingIndex];
  document.getElementById("missingProgress").textContent=`Word ${missingIndex+1} of 5`;
  document.getElementById("missingResult").textContent="";
  document.getElementById("missingAnswer").value="";
  let display="";
  for(let i=0;i<currentMissing.length;i++)display+=(i%3===0?"_":currentMissing[i])+" ";
  document.getElementById("missingWord").textContent=display;
}
function checkMissing(){
  const answer=document.getElementById("missingAnswer").value.trim().toUpperCase();
  document.getElementById("missingResult").textContent=
    answer===currentMissing?"🎉 Correct! Great spelling!":`❌ Try again!`;
}
function nextMissing(){
  if(missingIndex<4){missingIndex++;loadMissing()}
  else document.getElementById("missingResult").textContent="🎉 You completed all 5 words!";
}

showGame("home");
