
$(document).ready(function() {
    // PC section1
    let currentIndex = 0;
    const slides = $('.slides img');
    const total = slides.length;

    function showSlide(index) {
        slides.removeClass('active');
        slides.eq(index).addClass('active');
    }

    $('.prev').click(function() {
        currentIndex = (currentIndex - 1 + total) % total; 
        showSlide(currentIndex);
    });

    $('.next').click(function() {
        currentIndex = (currentIndex + 1) % total; 
        showSlide(currentIndex);
    });
 

    // section2 nav
    const menuItems = $('.section2_nav li a');
    menuItems.first().addClass('active');
    menuItems.click(function(e){
        e.preventDefault();
        menuItems.removeClass('active');
        $(this).addClass('active');
    });

    // secton2 scroll
    var $slideArea2 = $('.section2_item_wrap');
    var $progressBar2 = $('.section2_scroll');
    function updateProgress2() {
        if(window.innerWidth >= 1025) {
            $progressBar2.css('width', '0%');
            return;
        }
        var maxScroll = $slideArea2[0].scrollWidth - $slideArea2[0].clientWidth;
        var percent = $slideArea2.scrollLeft() / maxScroll * 100;
        $progressBar2.css('width', percent + '%');
    }

    // section3 scroll
    var $slideArea3 = $('.section3_item_wrap');
    var $progressBar3 = $('.section3_scroll');  
    function updateProgress3() {
        if(window.innerWidth >= 1025) {
            $progressBar3.css('width', '0%');
            return;
        }
        var maxScroll = $slideArea3[0].scrollWidth - $slideArea3[0].clientWidth;
        var percent = $slideArea3.scrollLeft() / maxScroll * 100;
        $progressBar3.css('width', percent + '%');
    }

    // section4 scroll
    var $slideArea4 = $('.section4_con_wrap');
    var $progressBar4 = $('.section4_scroll');  
    function updateProgress4() {
        if(window.innerWidth >= 1025) {
            $progressBar4.css('width', '0%');
            return;
        }
        var maxScroll = $slideArea4[0].scrollWidth - $slideArea4[0].clientWidth;
        var percent = $slideArea4.scrollLeft() / maxScroll * 100;
        $progressBar4.css('width', percent + '%');
    }

    // section5 scroll
    var $slideArea5 = $('.section5_con_wrap');
    var $progressBar5 = $('.section5_scroll');  
    function updateProgress5() {
        if(window.innerWidth >= 1025) {
            $progressBar5.css('width', '0%');
            return;
        }
        var maxScroll = $slideArea5[0].scrollWidth - $slideArea5[0].clientWidth;
        var percent = $slideArea5.scrollLeft() / maxScroll * 100;
        $progressBar5.css('width', percent + '%');
    }
    

    // scroll 공통
    $slideArea2.on('scroll', updateProgress2);
    $slideArea3.on('scroll', updateProgress3);
    $slideArea4.on('scroll', updateProgress4);
    $slideArea5.on('scroll', updateProgress5);
    $(window).on('resize', function() {
        updateProgress2();
        updateProgress3();
        updateProgress4();
        updateProgress5();
    });

});