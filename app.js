const methods = [
  {name:'V60', image:'method_v60_pour_1797466789913.jpg', alt:'Preparación de café filtrado V60', description:'El filtro de papel ofrece una taza limpia, con aromas definidos y cuerpo ligero.', grind:'Media-fina', cup:'Limpia y aromática'},
  {name:'Prensa francesa', image:'method_french_press_1797466789303.jpg', alt:'Café preparado en prensa francesa', description:'La inmersión y el filtro metálico conservan los aceites del café y aportan una textura más plena.', grind:'Gruesa', cup:'Cuerpo pleno'},
  {name:'AeroPress', image:'method_aeropress_craft_1797466790165.jpg', alt:'AeroPress y filtros de papel', description:'Combina inmersión breve y presión manual para experimentar con recetas de una taza.', grind:'Media a media-fina', cup:'Intensa y equilibrada'},
  {name:'Moka', image:'method_moka_italian_1797466791558.jpg', alt:'Cafetera Moka italiana', description:'La presión del vapor impulsa el agua a través del café y produce una bebida concentrada.', grind:'Media-fina', cup:'Intensa y cálida'}
];
const tabs = [...document.querySelectorAll('[role="tab"]')];
function selectMethod(index, focus = false) {
  const method = methods[index];
  tabs.forEach((tab, i) => { tab.setAttribute('aria-selected', String(i === index)); tab.tabIndex = i === index ? 0 : -1; });
  document.querySelector('#method-panel').setAttribute('aria-labelledby', 'tab-' + index);
  document.querySelector('#method-name').textContent = method.name;
  document.querySelector('#method-description').textContent = method.description;
  document.querySelector('#method-grind').textContent = method.grind;
  document.querySelector('#method-cup').textContent = method.cup;
  const image = document.querySelector('#method-image');
  image.src = '/images/' + method.image;
  image.alt = method.alt;
  if (focus) tabs[index].focus();
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectMethod(index));
  tab.addEventListener('keydown', event => {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    else return;
    event.preventDefault();
    selectMethod(next, true);
  });
});
const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
function closeMenu() { menu.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); }
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
});
nav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
document.querySelector('#demo-open').addEventListener('click', () => document.querySelector('#demo-dialog').showModal());
