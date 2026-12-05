const archive = document.querySelector('details');
archive.addEventListener('toggle', () => {
  archive.querySelector('summary').textContent = archive.open
    ? 'Diğer yazılarımı gizle'
    : 'Diğer yazılarımı göster';
});
