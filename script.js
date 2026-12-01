// =========================================================
// CABOURG EN HUMOUR · Petit script
// Le JavaScript, ce sont les "muscles" du site : ce qui bouge.
// =========================================================

// 1. Le menu "burger" sur téléphone : un clic l'ouvre, un clic le ferme
const burger = document.querySelector('.entete__burger');
const nav = document.querySelector('.entete__nav');

burger.addEventListener('click', () => {
  const ouvert = nav.classList.toggle('ouvert');
  burger.setAttribute('aria-expanded', ouvert);
});

// Quand on clique sur un lien du menu, on le referme
nav.querySelectorAll('a').forEach(lien =>
  lien.addEventListener('click', () => nav.classList.remove('ouvert'))
);

// 2. Les blocs apparaissent en douceur quand on fait défiler la page
const observateur = new IntersectionObserver(entrees => {
  entrees.forEach(entree => {
    if (entree.isIntersecting) {
      entree.target.classList.add('visible');
      observateur.unobserve(entree.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.apparait').forEach(bloc => observateur.observe(bloc));
