document.addEventListener('DOMContentLoaded', () => {
  const mainHeaders = document.querySelectorAll('.section-header');
  const subHeaders = document.querySelectorAll('.sub-header');

  mainHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const section = header.parentElement;
      section.classList.toggle('collapsed');
    });
  });

  subHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const subSection = header.parentElement;
      subSection.classList.toggle('collapsed');
    });
  });
});
