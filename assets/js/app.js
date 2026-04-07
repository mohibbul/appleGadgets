$(document).ready(function () {
    // slick slider
       $('.big_banner').slick({
      arrows: true,
      prevArrow:'<i class="fa-solid fa-angle-left banner_slider_arrow"></i>',
      nextArrow:'<i class="fa-solid fa-angle-right banner_slider_arrow"></i>',
      autoplay: true,
      autoplaySpeed: 4000,
      speed:1000,
      pauseOnHover: false,
      dots: true,
      appendDots: $('.banner_slider_dots_container'),
      dotsClass:'banner_slider_dots'
    }); 

    $('.Trends_slider').slick({
        slidesToShow: 4,
        arrows: true,
        prevArrow: '<i class="fa-solid fa-angle-left trends_slider_arrow"></i>',
        nextArrow: '<i class="fa-solid fa-angle-right trends_slider_arrow"></i>',
        autoplay: true,
        autoplaySpeed: 4000,
        speed:500,
        pauseOnHover: false,

    });




});
