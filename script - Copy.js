(function () {
  var backdrop = document.getElementById('modal-backdrop');
  var productCards = document.querySelectorAll('.product-card');
  var closeButtons = document.querySelectorAll('.modal-close');

  function openModal(id) {
    var modal = document.getElementById('modal-' + id);
    if (!modal) return;
    backdrop.setAttribute('aria-hidden', 'false');
    modal.removeAttribute('hidden');
    modal.classList.add('is-open');
    backdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    modal.focus();
  }

  function closeModals() {
    backdrop.setAttribute('aria-hidden', 'true');
    backdrop.classList.remove('is-open');
    document.querySelectorAll('.modal.is-open').forEach(function (modal) {
      modal.classList.remove('is-open');
      modal.setAttribute('hidden', '');
    });
    document.body.style.overflow = '';
  }

  productCards.forEach(function (card) {
    var productId = card.getAttribute('data-product');
    if (!productId) return;

    card.querySelector('.btn-learn').addEventListener('click', function () {
      openModal(productId);
    });

    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && document.activeElement === card) {
        openModal(productId);
      }
    });
  });

  closeButtons.forEach(function (btn) {
    btn.addEventListener('click', closeModals);
  });

  backdrop.addEventListener('click', closeModals);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModals();
  });
})();
