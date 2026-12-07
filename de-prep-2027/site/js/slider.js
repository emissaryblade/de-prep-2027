(function () {
  var slider = document.querySelector(".slider");
  if (!slider) return;

  var track = slider.querySelector(".slider__track");
  var reviews = slider.querySelectorAll(".review");
  var prev = slider.querySelector(".slider__btn--prev");
  var next = slider.querySelector(".slider__btn--next");
  var dots = slider.querySelectorAll(".dot");
  if (!track || reviews.length === 0) return;

  var total = reviews.length;
  var index = 0;

  function goTo(i) {
    if (i < 0) i = 0;
    if (i > total - 1) i = total - 1;
    index = i;
    track.style.transform = "translateX(-" + index * 100 + "%)";

    dots.forEach(function (d) {
      d.classList.toggle("is-active", false);
    });
    if (dots[index]) dots[index].classList.toggle("is-active", true);
  }

  if (prev)
    prev.addEventListener("click", function () {
      goTo(index - 1);
    });
  if (next)
    next.addEventListener("click", function () {
      goTo(index + 1);
    });

  dots.forEach(function (d, i) {
    d.addEventListener("click", function () {
      goTo(i);
    });
  });

  // свайп на телефоне
  var startX = null;
  track.addEventListener(
    "touchstart",
    function (e) {
      startX = e.touches[0].clientX;
    },
    { passive: true },
  );
  track.addEventListener("touchend", function (e) {
    if (startX === null) return;
    var diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) goTo(index + 1);
      else goTo(index - 1);
    }
    startX = null;
  });

  goTo(0);
})();
