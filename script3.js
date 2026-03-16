// Image Carousel

let images = [
"https://picsum.photos/800/300?1",
"https://picsum.photos/800/300?2",
"https://picsum.photos/800/300?3"
];

let index = 0;

function showImage(){
document.getElementById("carousel-img").src = images[index];
}

function nextImage(){
index++;
if(index >= images.length) index = 0;
showImage();
}

function prevImage(){
index--;
if(index < 0) index = images.length-1;
showImage();
}


// Quiz Data

let quiz = [
{
question:"Which language runs in the browser?",
answers:["Java","C","JavaScript","Python"],
correct:2
},
{
question:"What does CSS stand for?",
answers:[
"Central Style Sheets",
"Cascading Style Sheets",
"Coding Style System",
"Creative Style Syntax"],
correct:1
}
];

let qIndex = 0;
let score = 0;

function loadQuestion(){

let q = quiz[qIndex];

document.getElementById("question").innerText = q.question;

let ansDiv = document.getElementById("answers");
ansDiv.innerHTML = "";

q.answers.forEach((ans,i)=>{

let btn = document.createElement("button");
btn.innerText = ans;

btn.onclick = function(){
if(i === q.correct){
score++;
}
};

ansDiv.appendChild(btn);

});
}

function nextQuestion(){

qIndex++;

if(qIndex < quiz.length){
loadQuestion();
}else{
document.getElementById("score").innerText =
"Your Score: "+score;
}

}

loadQuestion();


// Fetch Joke API

function getJoke(){

fetch("https://official-joke-api.appspot.com/random_joke")

.then(res => res.json())

.then(data => {
document.getElementById("joke").innerText =
data.setup + " - " + data.punchline;
});

}