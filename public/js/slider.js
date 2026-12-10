document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.slider__slide');
  const nextButton = document.getElementById('next-slide');
  const previousButton = document.getElementById('prev-slide');
  let currentIndex = 0;

  if (slides.length === 0 || !nextButton || !previousButton) return;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.style.display = i === index ? 'block' : 'none';
    });
  }

  nextButton.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  });

  previousButton.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    showSlide(currentIndex);
  });
});
