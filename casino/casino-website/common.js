function getCoins(){
  return parseInt(localStorage.getItem("coins") || 1000);
}

function setCoins(v){
  localStorage.setItem("coins", v);
}

function updateWallet(){
  let w=document.getElementById("wallet");
  if(w) w.innerText="Coins: "+getCoins();
}

function validBet(b){
  if(!b || b<=0 || b>getCoins()){
    alert("Invalid bet");
    return false;
  }
  return true;
}

function saveScore(){
  let name=localStorage.getItem("user") || "Player";
  let score=getCoins();
  let board=JSON.parse(localStorage.getItem("board")||"[]");

  board.push({name,score});
  board.sort((a,b)=>b.score-a.score);
  board=board.slice(0,10);

  localStorage.setItem("board",JSON.stringify(board));
}
