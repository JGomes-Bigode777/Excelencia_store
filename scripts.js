// Seletores
const items = Array.from(document.querySelectorAll('.item'));
const dots = Array.from(document.querySelectorAll('.dot'));
const btnPrev = document.getElementById('prev');
const btnNext = document.getElementById('next');
const slideNumber = document.getElementById('slideNumber');

let current = Math.max(0, items.findIndex(el => el.classList.contains('active')));
if (current === -1) current = 0;

// Funções utilitárias
function setActive(index){
  // limites e loop
  if (index < 0) index = items.length - 1;
  if (index >= items.length) index = 0;

  // atualiza classes
  items.forEach((el, i) => el.classList.toggle('active', i === index));
  dots.forEach((el, i) => {
    el.classList.toggle('active', i === index);
    el.setAttribute('aria-selected', i === index ? 'true' : 'false');
  });

  // número com zero à esquerda
  slideNumber.textContent = String(index + 1).padStart(2, '0');

  // aria-label de acessibilidade
  items[index].setAttribute('aria-label', `${index + 1} de ${items.length}`);

  current = index;
}

function next(){ setActive(current + 1); }
function prev(){ setActive(current - 1); }

// Eventos
btnNext.addEventListener('click', next);
btnPrev.addEventListener('click', prev);

dots.forEach((dot, i) => {
  dot.addEventListener('click', () => setActive(i));
});

// Teclado
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') next();
  if (e.key === 'ArrowLeft') prev();
});

// Inicialização
setActive(current);

// ====================
// Segundo Carrossel
// ====================
const items2 = Array.from(document.querySelectorAll('.second-list .item'));
const dots2 = Array.from(document.querySelectorAll('.second-indicators .dot'));
const btnPrev2 = document.getElementById('prev2');
const btnNext2 = document.getElementById('next2');
const slideNumber2 = document.getElementById('slideNumber2');

let current2 = Math.max(0, items2.findIndex(el => el.classList.contains('active')));
if (current2 === -1) current2 = 0;

function setActive2(index){
  if (index < 0) index = items2.length - 1;
  if (index >= items2.length) index = 0;

  items2.forEach((el, i) => el.classList.toggle('active', i === index));
  dots2.forEach((el, i) => {
    el.classList.toggle('active', i === index);
    el.setAttribute('aria-selected', i === index ? 'true' : 'false');
  });

  slideNumber2.textContent = String(index + 1).padStart(2, '0');
  items2[index].setAttribute('aria-label', `${index + 1} de ${items2.length}`);

  current2 = index;
}

function next2(){ setActive2(current2 + 1); }
function prev2(){ setActive2(current2 - 1); }

btnNext2.addEventListener('click', next2);
btnPrev2.addEventListener('click', prev2);
dots2.forEach((dot, i) => dot.addEventListener('click', () => setActive2(i)));

document.addEventListener('keydown', (e) => {
  // se quiser que as setas controlam os dois, deixe assim;
  // se preferir separar, comente esta parte
  if (e.key === 'ArrowRight') next2();
  if (e.key === 'ArrowLeft') prev2();
});

setActive2(current2);

//*redirecionamento wpp*//

const WHATSAPP_NUMBER = "5519988414906";

document.querySelectorAll('.list .item').forEach(item => {
  const btn = item.querySelector('.btn'); // seu botão atual
  if (!btn) return;

  // Confere se o botão é de “Saiba Mais” (ignora caixa/acentos)
  const label = (btn.textContent || "").normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
  if (!label.includes('saiba mais')) return;

  // Pega o nome do produto do <h2> dentro do mesmo slide
  const h2 = item.querySelector('.product-name');
  const produto = (h2?.textContent || "Produto").trim();

  btn.addEventListener('click', () => {
    const mensagem = `Olá! Tenho interesse no produto: ${produto}. Pode me dar mais informações?`;
    const url1 = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;
    const url2 = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(mensagem)}`;
    const win = window.open(url1, "_blank");
    if (!win || win.closed || typeof win.closed === 'undefined') {
      window.location.href = url2;
    }
  });
});