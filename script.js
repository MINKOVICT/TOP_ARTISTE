$(function () {

    /* ===================================================
       DESKTOP ACCORDION
    =================================================== */
    var $mainMenuItems = $("#main-menu ul").children("li"),
        totalMainMenuItems = $mainMenuItems.length,
        openedIndex = 2,

        init = function () {
            bindDesktopEvents();
            if (validIndex(openedIndex)) {
                animateItem($mainMenuItems.eq(openedIndex), true, 700);
            }
        },

        bindDesktopEvents = function () {
            // Click on image panel
            $mainMenuItems.children(".images").on("click", function () {
                var newIndex = $(this).parent().index();
                checkAndAnimateItem(newIndex);
            });

            // Hover on buttons
            $(".button")
                .on("mouseenter touchstart", function () {
                    $(this).addClass("hovered");
                })
                .on("mouseleave touchend", function () {
                    $(this).removeClass("hovered");
                });

            // Click on button
            $(".button").on("click", function () {
                var newIndex = $(this).index();
                checkAndAnimateItem(newIndex);
            });
        },

        validIndex = function (indexToCheck) {
            return (indexToCheck >= 0) && (indexToCheck < totalMainMenuItems);
        },

        animateItem = function ($item, toOpen, speed) {
            var $colorImage = $item.find(".color"),
                itemParam = toOpen ? { width: "420px" } : { width: "140px" },
                colorImageParam = toOpen ? { left: "0px" } : { left: "140px" };

            $colorImage.animate(colorImageParam, speed);
            $item.animate(itemParam, speed);
        },

        checkAndAnimateItem = function (indexToCheckAndAnimate) {
            if (openedIndex === indexToCheckAndAnimate) {
                animateItem($mainMenuItems.eq(indexToCheckAndAnimate), false, 250);
                openedIndex = -1;
            } else {
                if (validIndex(indexToCheckAndAnimate)) {
                    animateItem($mainMenuItems.eq(openedIndex), false, 250);
                    openedIndex = indexToCheckAndAnimate;
                    animateItem($mainMenuItems.eq(openedIndex), true, 250);
                }
            }
        };

    init();

    /* ===================================================
       MOBILE CARDS — tap to toggle B&W ↔ Color
    =================================================== */
    var $mobileCards = $(".mobile-card");

    $mobileCards.on("click touchend", function (e) {
        // Prevent double-fire on touch devices
        if (e.type === "touchend") e.preventDefault();

        var $this = $(this);

        // Toggle the clicked card
        if ($this.hasClass("active")) {
            $this.removeClass("active");
        } else {
            // Close others, open this one
            $mobileCards.removeClass("active");
            $this.addClass("active");
        }
    });

    /* ===================================================
       SWIPE SUPPORT (mobile) — swipe left/right between cards
    =================================================== */
    var touchStartX = 0,
        touchStartY = 0,
        currentCardIndex = -1;

    $mobileCards.on("touchstart", function (e) {
        var touch = e.originalEvent.touches[0];
        touchStartX = touch.clientX;
        touchStartY = touch.clientY;
        currentCardIndex = $(this).index();
    });

    $mobileCards.on("touchmove", function (e) {
        // Prevent page scroll while swiping horizontally
        var touch = e.originalEvent.touches[0];
        var dx = Math.abs(touch.clientX - touchStartX);
        var dy = Math.abs(touch.clientY - touchStartY);
        if (dx > dy) {
            e.preventDefault();
        }
    });

    $mobileCards.on("touchend", function (e) {
        var touch = e.originalEvent.changedTouches[0];
        var dx = touch.clientX - touchStartX;
        var dy = touch.clientY - touchStartY;

        // Only handle horizontal swipes (ignore vertical scrolls)
        if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
            e.preventDefault();
            e.stopImmediatePropagation();

            var targetIndex;
            if (dx < 0) {
                // Swipe left → next card
                targetIndex = Math.min(currentCardIndex + 1, $mobileCards.length - 1);
            } else {
                // Swipe right → previous card
                targetIndex = Math.max(currentCardIndex - 1, 0);
            }

            $mobileCards.removeClass("active");
            $mobileCards.eq(targetIndex).addClass("active");

            // Scroll to the targeted card smoothly
            $('html, body').animate({
                scrollTop: $mobileCards.eq(targetIndex).offset().top - 80
            }, 300);
        }
    });

});
