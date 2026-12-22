// Интерактивность демонстрационного макета.
const one = selector => document.querySelector(selector);
const all = selector => document.querySelectorAll(selector);
for (let i = 0; i < 58; i++) {
  const ring = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
  ring.setAttribute('rx', 152);
  ring.setAttribute('ry', 76);
  ring.setAttribute('transform', `translate(${(i-29)*5} ${35*Math.sin(i/9)}) rotate(${i*2.8})`);
  one('.orbit g').append(ring);
}
all('.form-slot').forEach(slot => slot.append(one('#fields').content.cloneNode(true)));
all('form').forEach(form => form.onsubmit = event => event.preventDefault());
all('[data-open-modal],.price-card button').forEach(button => button.onclick = () => one('#popup').showModal());
all('.modal-close').forEach(button => button.onclick = () => button.closest('dialog').close());
one('#guide').onclick = () => one('#key').showModal();
one('#notes').onclick = event => {
  const hidden = document.body.classList.toggle('clean');
  event.target.textContent = hidden ? 'Показать ТЗ' : 'Скрыть ТЗ';
  event.target.setAttribute('aria-pressed', !hidden);
};

const toggle = one('.menu-toggle');
function showMenu(open) {
  toggle.textContent = open ? '×' : '☰';
  toggle.setAttribute('aria-expanded', open);
  one('#menu').classList.toggle('open', open);
}
toggle.onclick = () => showMenu(!one('#menu').classList.contains('open'));
all('.nav-item button').forEach(button => button.onclick = () => {
  button.setAttribute('aria-expanded', button.getAttribute('aria-expanded') !== 'true');
});
all('.site-header a').forEach(link => link.onclick = () => showMenu(false));
document.addEventListener('keydown', e => { if(e.key === 'Escape') showMenu(false); });

const quotes = [[one('blockquote').textContent,one('.review-author').textContent],
  ['«Мы дали прототип пяти ученикам. За одну встречу стало понятно, почему они не находят домашнее задание».','Анна Лукина · Quiz'],
  ['«Теперь маршрут можно сохранить без регистрации. Именно этого нам не хватало в первой версии».','Илья Орлов · Velo'],
  ['«Наши слушатели собирают общий плейлист по ссылке. Даже приложение скачивать не нужно».','Вера Миронова · Beat']];
let slide = 0;
all('.round-btn').forEach((button, i) => button.onclick = () => {
  slide = (slide + (i ? 1 : -1) + quotes.length) % quotes.length;
  [one('blockquote').textContent,one('.review-author').textContent] = quotes[slide];
  one('.review-controls span').textContent = `0${slide+1} / 04`;
});
