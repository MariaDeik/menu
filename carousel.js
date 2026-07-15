(function () {
  var track = document.querySelector('.carousel-track');
  if (!track) return;

  var slides = track.querySelectorAll('.slide');
  var prevBtn = document.querySelector('.carousel-btn.prev');
  var nextBtn = document.querySelector('.carousel-btn.next');
  var index = 0;

  function showSlide(newIndex) {
    slides[index].classList.remove('active');
    index = (newIndex + slides.length) % slides.length;
    slides[index].classList.add('active');
  }

  prevBtn.addEventListener('click', function () {
    showSlide(index - 1);
  });

  nextBtn.addEventListener('click', function () {
    showSlide(index + 1);
  });
})();
