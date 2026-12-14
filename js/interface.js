( function($) {
  'use strict';

    var SITE = window.SITE || {};

    /* Show the page as soon as the opening screen's images are ready
       (not after every photo on the page), with a 1.5 s safety net */
    var revealed = false;
    function reveal(){
        if (revealed) return;
        revealed = true;
        $('.loader').fadeOut(200);
        $('.blur-scroll').addClass('loaded');
    }
    var heroImgs = $('#hero-portrait, #hero-backdrop-logo').filter(function(){ return this.getAttribute('src'); }).get();
    function heroReady(){ return heroImgs.every(function(i){ return i.complete; }); }
    if (heroReady()) { reveal(); }
    else { $(heroImgs).on('load error', function(){ if (heroReady()) reveal(); }); }
    setTimeout(reveal, 1500);
    $(window).on('load', reveal);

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

    /* Re-measure scroll animations as lazy photos arrive and change the page height */
    var aosTimer;
    $('.content img').on('load', function(){
        clearTimeout(aosTimer);
        aosTimer = setTimeout(function(){ AOS.refresh(); }, 150);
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



    /* ---------------------------------------------------------------
       Pages: each menu button shows its own page instead of one long
       scroll. Links like #about still work, and Back/Forward too.
    --------------------------------------------------------------- */
    var $pages = $('#home, .content > section[id]');
    var pageIds = $pages.map(function(){ return this.id; }).get();
    $('body').addClass('page-mode');

    function pageFromUrl(){
        var id = (location.hash || '').replace('#', '');
        return pageIds.indexOf(id) >= 0 ? id : 'home';
    }

    function showPage(id, fromHistory){
        if (pageIds.indexOf(id) < 0) id = 'home';
        var onHome = id === 'home';

        $pages.each(function(){ $(this).toggleClass('page-hidden', this.id !== id); });
        $('.content').toggleClass('page-hidden', onHome);
        $('body').toggleClass('on-home', onHome).removeClass('menu-is-open');

        // highlight the menu button for this page
        $('.navbar-nav .nav-link').each(function(){
            var on = this.hash === '#' + id;
            $(this).toggleClass('active', on).parent('li').toggleClass('active', on);
        });

        window.scrollTo(0, 0);

        // replay this page's entrance animation and scroll animations
        var $p = $('#' + id);
        $p.find('.aos-animate').removeClass('aos-animate');
        $p.removeClass('page-enter');
        void $p[0].offsetWidth;
        $p.addClass('page-enter');

        // carousels measure themselves now that they are visible
        $p.find('.owl-carousel').trigger('refresh.owl.carousel');
        footerHeight();
        setTimeout(function(){ AOS.refreshHard(); }, 40);

        if (!fromHistory && history.pushState) {
            history.pushState(null, '', onHome ? location.pathname + location.search : '#' + id);
        }
    }

    $(document).on('click', 'a[href^="#"]', function(e){
        var id = this.hash.replace('#', '');
        if (pageIds.indexOf(id) < 0) return;
        e.preventDefault();
        showPage(id);
    });

    $(window).on('popstate', function(){ showPage(pageFromUrl(), true); });

    showPage(pageFromUrl(), true);

})(jQuery);
