// ---- stage navigation ----
const body = document.body;
function goTo(stage){
  document.querySelectorAll('.card').forEach(c => c.classList.add('hidden'));
  document.getElementById(stage).classList.remove('hidden');
  body.setAttribute('data-stage', stage);
}

document.getElementById('continueBtn').addEventListener('click', () => goTo('ask'));
document.getElementById('detailsBtn').addEventListener('click', () => goTo('details'));

// ---- dodging "No" button ----
const noBtn = document.getElementById('no');
const btnRow = document.querySelector('.btn-row');

function dodge(){
  const rowRect = btnRow.getBoundingClientRect();
  const maxLeft = Math.max(rowRect.width - noBtn.offsetWidth, 40);
  const maxTop = Math.max(rowRect.height - noBtn.offsetHeight, 10);
  noBtn.style.position = 'absolute';
  noBtn.style.left = Math.random() * maxLeft + 'px';
  noBtn.style.top = Math.random() * maxTop + 'px';
}
noBtn.addEventListener('mouseover', dodge);
noBtn.addEventListener('touchstart', (e) => { e.preventDefault(); dodge(); }, { passive:false });
noBtn.addEventListener('click', (e) => { e.preventDefault(); dodge(); });

document.getElementById('yes').addEventListener('click', () => {
  goTo('yay');
  confetti({ particleCount: 200, spread: 100 });
});

// ---- ambient falling petals ----
const petalLayer = document.getElementById('petals');
const PETAL_COUNT = 22;

for (let i = 0; i < PETAL_COUNT; i++){
  const p = document.createElement('div');
  p.className = 'petal';
  const left = Math.random() * 100;
  const fallDuration = 8 + Math.random() * 9;
  const swayDuration = 3 + Math.random() * 3;
  const delay = Math.random() * 12;
  const scale = 0.6 + Math.random() * 0.9;
  p.style.left = left + 'vw';
  p.style.animationDuration = `${fallDuration}s, ${swayDuration}s`;
  p.style.animationDelay = `${-delay}s, ${-delay}s`;
  p.style.transform = `scale(${scale})`;
  petalLayer.appendChild(p);
}
