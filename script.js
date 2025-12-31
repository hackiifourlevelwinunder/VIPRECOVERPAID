function unlock(){
  if(document.getElementById("key").value === "VIP001@"){
      document.getElementById("lock").style.display="none";
      document.getElementById("panel").style.display="block";
  }else{
      alert("Wrong Key");
  }
}

function getIST(){
  let d = new Date();
  let utc = d.getTime() + (d.getTimezoneOffset()*60000);
  return new Date(utc + (5.5*3600000));
}

function getRound(){
  let t = getIST();

  let base = new Date(t);
  base.setHours(5,30,0,0);

  if(t < base){
     base.setDate(base.getDate()-1);
  }

  let diff = Math.floor((t-base)/60000);
  let round = diff+1;

  return {round, sec:60-t.getSeconds()};
}

function prng(seed){
 let x = Math.sin(seed)*10000;
 return Math.floor((x - Math.floor(x))*10);
}

function getColorText(n){
 if([1,3,7,9].includes(n)) return "<span class='green'>GREEN</span>";
 if([2,4,6,8].includes(n)) return "<span class='red'>RED</span>";
 if(n === 5) return "<span class='green'>GREEN</span> + <span class='violet'>VIOLET</span>";
 if(n === 0) return "<span class='red'>RED</span> + <span class='violet'>VIOLET</span>";
}

let decided = null;
let history=[];

setInterval(()=>{

 let t = getRound();

 document.getElementById("round").innerHTML = "ROUND : " + t.round;
 document.getElementById("timer").innerHTML = t.sec;

 if(t.sec === 30 && decided === null){
     decided = prng(Number(String(t.round)+"2026"));
 }

 if(t.sec === 0){

    let n = decided;
    document.getElementById("number").innerHTML = n;
    document.getElementById("colorText").innerHTML = getColorText(n);

    history.unshift(
      `<div class='item'>
       ${n} — ${getColorText(n)}
       </div>`
    );

    if(history.length>50) history.pop();

    document.getElementById("history").innerHTML = history.join("");

    decided = null;
 }

},1000);