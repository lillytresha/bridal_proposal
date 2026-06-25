const questions=[
"Do you love me? ❤️",
"Will you laugh with me? 😊",
"Will you help me choose dresses? 👗",
"Will you stand beside me on my special day? 💍",
"Will you be my Bridesmaid? 💖"
];

let current=0;

function nextQuestion(){

current++;

if(current<questions.length){

document.getElementById("question").innerHTML=questions[current];

document.getElementById("sub").innerHTML="";

document.getElementById("yes").innerHTML="Yes 💖";

document.getElementById("no").style.display="inline-block";

}

else{

document.querySelector(".card").innerHTML=`

<h1>🎉 YAY!! 🎉</h1>

<h2>You Said YES! 💖</h2>

<p>
You're officially my Bridesmaid.
<br><br>
I can't imagine this special day without you.
</p>

`;

document.body.style.background="#ffd9ea";

}

}

const no=document.getElementById("no");

no.addEventListener("mouseover",()=>{

let x=Math.random()*300-150;

let y=Math.random()*200-100;

no.style.transform=`translate(${x}px,${y}px)`;

});
