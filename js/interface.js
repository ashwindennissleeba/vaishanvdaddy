( function($) {
  'use strict';

    var SITE = window.SITE || {};

    /* Window Load */
    $(window).on('load',function(){
        $('.loader').fadeOut(200);
        $('.blur-scroll').addClass('loaded');
    });

    /* Window Scroll */
    $(window).on('scroll', function () {
        var pixs = $(document).scrollTop()
        pixs = pixs / 100;
        $(".blur-scroll").css({"-webkit-filter": "blur("+pixs+"px)","filter": "blur("+pixs+"px)" });
    });


    /* Parallax */
    if ($('.jarallax').length){
        var hero = SITE.hero || {};
        $('.jarallax').jarallax({
            speed: 0.75,
            imgPosition: ($('body').hasClass('hero-stacked') ? hero.mobilePosition : hero.position) || '50% 50%'
     });
    }

    /* Aos */
    AOS.init({
        easing: 'ease-in-out-sine',
        duration: 700,
    });


    /* Navbar Fixed */
    var navbarDesctop = $('.navbar-desctop');
    var origOffsetY = navbarDesctop.offset().top;

    $(window).on('scroll',function(){
        if ($(window).scrollTop() > origOffsetY) {
            navbarDesctop.addClass('fixed');
        } else {
            navbarDesctop.removeClass('fixed');
        }
    });

    /* Navbar toggler */
    $('.toggler').on('click',function(){
        $('body').addClass('menu-is-open');
    });

    $('.close, .click-capture').on('click',function(){
        $('body').removeClass('menu-is-open');
    });

    /* Navbar scroll*/
    $('.navbar-nav li a, a.navbar-brand, a.brand').on('click', function() {
        var target = $(this.hash);
        if (target.length) {
            $('html,body').animate({
                scrollTop: (target.offset().top)
            }, 1000);
            $('body').removeClass('menu-is-open');
            return false;
        }
    });

    /* Scrollspy*/
    $('body').scrollspy({ target: '#scrollspy' });


    /* Fixed Footer */
    footerHeight();

    $(window).on('resize', function(){
        footerHeight();
    });

     function footerHeight(){
        var tooTall = $('footer').outerHeight() > $(window).height();
        $('body').toggleClass('footer-static', tooTall);
        $('body.fixed-footer .wrapper').css('margin-bottom',function(e){
            return tooTall ? 0 : $('body.fixed-footer footer').outerHeight();
        });
    }

    /* Works carousel */
    if ($('.works-carousel').length){
        $('.works-carousel').owlCarousel({
            loop:true,
            margin:0,
            nav:true,
            smartSpeed:600,
            dots:false,
            items:1,
            autoWidth:true,
            navText: ['<div class="arrow"><div class="arrow-top"></div><div class="arrow-bottom"></div></div>','<div class="arrow"><div class="arrow-top"></div><div class="arrow-bottom"></div></div>']
        });
    }


    /* Experience carousel */
   if ($('.experience-carousel').length){
        $('.experience-carousel').owlCarousel({
            loop:false,
            margin:30,
            smartSpeed:1000,
            items:1,
            nav:false,
            dots:true
        });
    }



    /* Testimonials carousel */
    if ($('.testimonials-carousel').length){
            $('.testimonials-carousel').owlCarousel({
            loop:false,
            margin:30,
            items:1,
            nav:true,
            navText: ['<div class="arrow"><div class="arrow-top"></div><div class="arrow-bottom"></div></div>','<div class="arrow"><div class="arrow-top"></div><div class="arrow-bottom"></div></div>'],
            dots:false
        });
    }


    /* Subscribe Form: only active when a Mailchimp URL is set in content.js */
    var mailchimpUrl = ((SITE.footer || {}).newsletter || {}).mailchimpUrl;
    if ($('.js-subscribe-form').length && mailchimpUrl){
        $('.js-subscribe-form').ajaxChimp({
            language: 'cm',
            url: mailchimpUrl
        });

        $.ajaxChimp.translations.cm = {
            'submit': 'Submitting...',
            0: 'Awesome! We have sent you a confirmation email',
            1: 'Please enter a value',
            2: 'An email address must contain a single @',
            3: 'The domain portion of the email address is invalid (the portion after the @: )',
            4: 'The username portion of the email address is invalid (the portion before the @: )',
            5: 'This email address looks fake or invalid. Please enter a real email address'
        };
    }


})(jQuery);
