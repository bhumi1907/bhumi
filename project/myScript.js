let currentQuestionIndex = 0; 
let score = 0; 
let timer; 
let timeLeft = 15; 
let questions = []; 
const questionEl = document.getElementById('question'); 
const choicesEl = document.getElementById('choices'); 
const nextBtn = document.getElementById('next-btn'); 
const resultEl = document.getElementById('result'); 
const timeEl = document.getElementById('time'); 
async function fetchQuestions() { 
const res = await fetch('http://localhost:3000/api/questions'); 
questions = await res.json(); 
showQuestion(); 
} 
function showQuestion() { 
clearInterval(timer); 
timeLeft = 15; 
timeEl.textContent = timeLeft; 
timer = setInterval(updateTimer, 1000); 
const question = questions[currentQuestionIndex]; 
questionEl.textContent = question.question; 
choicesEl.innerHTML = ''; 
question.choices.forEach(choice => { 
const li = document.createElement('li'); 
li.textContent = choice; 
li.addEventListener('click', () => selectAnswer(li, choice)); 
choicesEl.appendChild(li); 
}); 
nextBtn.style.display = 'none'; 
} 
function updateTimer() { 
timeLeft--; 
timeEl.textContent = timeLeft; 
if (timeLeft === 0) { 
clearInterval(timer); 
showNext(); 
} 
} 
let selected = null; 
function selectAnswer(element, choice) { 
Array.from(choicesEl.children).forEach(li => li.classList.remove('selected')); 
element.classList.add('selected'); 
selected = choice; 
nextBtn.style.display = 'inline-block'; 
} 
function showNext() { 
const correct = questions[currentQuestionIndex].correctAnswer; 
if (selected === correct) score++; 
currentQuestionIndex++; 
if (currentQuestionIndex < questions.length) { 
selected = null; 
showQuestion(); 
} else { 
showResult(); 
} 
} 
function showResult() { 
questionEl.textContent = ''; 
choicesEl.innerHTML = ''; 
document.getElementById('timer').style.display = 'none'; 
nextBtn.style.display = 'none'; 
resultEl.textContent = `You scored ${score} out of ${questions.length}`; 
} 
nextBtn.addEventListener('click', showNext); 
fetchQuestions();
