// Mostra cada seção uma vez, quando ela entra na tela.
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      entrada.target.classList.add('visivel');
      observador.unobserve(entrada.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });

  document.querySelectorAll('.surge').forEach((el) => observador.observe(el));
});
