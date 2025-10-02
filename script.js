// Dark/Light mode toggle
const modeBtn = document.getElementById('modeToggle');
modeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

// Counter animation (for lives saved)
let livesSaved = document.getElementById('livesSaved');
let count = 0;
let target = 12345;
function updateCounter(){
  if(count<target){
    count += Math.ceil(target/200);
    livesSaved.innerText = count;
    requestAnimationFrame(updateCounter);
  } else { livesSaved.innerText = target; }
}
if(livesSaved) updateCounter();

// Back to top button
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', ()=>{
  if(window.scrollY>300){ backToTop.style.display='block'; }
  else { backToTop.style.display='none'; }
});
backToTop.addEventListener('click', ()=> window.scrollTo({top:0,behavior:'smooth'}));

// Simple Quiz Logic
let currentQ = 0;
let score = 0;
const quizQuestions = [
  {q:"Red traffic light means?", options:["Stop","Go","Slow down","Honk"], answer:0},
  {q:"Seatbelt is for?", options:["Style","Safety","Comfort","Speed"], answer:1},
  {q:"Phone while driving?", options:["Safe","Dangerous","Optional","Good"], answer:1}
];

function showQuiz(){
  const container = document.getElementById('quiz-container');
  if(!container) return;
  container.innerHTML = '';
  if(currentQ>=quizQuestions.length){
    container.innerHTML = `<h2>Score: ${score}/${quizQuestions.length}</h2>`;
    return;
  }
  const q = quizQuestions[currentQ];
  const div = document.createElement('div');
  div.className='quiz-question';
  div.innerHTML=`<h3>${q.q}</h3>`;
  q.options.forEach((opt,i)=>{
    const btn = document.createElement('div');
    btn.className='quiz-option';
    btn.innerText=opt;
    btn.addEventListener('click', ()=>{
      if(i===q.answer) score++;
      currentQ++;
      showQuiz();
    });
    div.appendChild(btn);
  });
  container.appendChild(div);
}
showQuiz();
