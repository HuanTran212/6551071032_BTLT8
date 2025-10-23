    $(document).ready(function () {
      const slideWrapper = $("#slides");
      const slideCount = $(".slide").length;
      const visibleSlides = 5;
      let index = 0;

      function showSlide() {
        const offset = -index * (100 / visibleSlides);
        slideWrapper.css("transform", `translateX(${offset}%)`);
      }

      let autoSlide = setInterval(function () {
        index = (index + 1) % (slideCount - visibleSlides + 1);
        showSlide();
      }, 2000); 
      $("#next").click(function () {
        clearInterval(autoSlide); 
        if (index < slideCount - visibleSlides) index++;
        else index = 0;
        showSlide();
      });

      $("#prev").click(function () {
        clearInterval(autoSlide);
        if (index > 0) index--;
        else index = slideCount - visibleSlides;
        showSlide();
      });
    });