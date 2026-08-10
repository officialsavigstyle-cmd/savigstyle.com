/* SAVIG STYLE - Product reviews summary + "Show More / Hide" toggle
   1. Calculates the real average rating and review count from the
      reviews actually listed on the page (never hardcoded) and fills
      in the "X out of 5 - Based on N reviews" summary at the top.
   2. Shows the latest 5 reviews by default. Clicking "Show More
      Reviews" reveals the rest; clicking again ("Hide Reviews")
      collapses back to the latest 5.
*/
(function () {
    'use strict';

    var VISIBLE_COUNT = 5;

    function renderSummary() {
        var starsWrap = document.getElementById('reviews-summary-stars');
        var textWrap = document.getElementById('reviews-summary-text');
        if (!starsWrap || !textWrap || !window.SavigRatings) return;

        var stats = window.SavigRatings.computeStats(document);

        if (stats.count === 0) {
            starsWrap.parentElement.style.display = 'none';
            return;
        }

        starsWrap.innerHTML = window.SavigRatings.starsHTML(stats.average, 20);
        textWrap.textContent = stats.average.toFixed(1) + ' out of 5 - Based on ' + stats.count +
            (stats.count === 1 ? ' review' : ' reviews');
    }

    function initShowMore() {
        var section = document.querySelector('.reviews-section');
        if (!section) return; // not on a product page

        var items = Array.prototype.slice.call(section.querySelectorAll('.review-item'));
        var btnWrap = document.getElementById('reviews-show-more-wrap');
        var btn = document.getElementById('reviews-show-more-btn');

        if (items.length <= VISIBLE_COUNT) {
            if (btnWrap) btnWrap.style.display = 'none';
            return;
        }

        var extraItems = items.slice(VISIBLE_COUNT);
        extraItems.forEach(function (item) {
            item.classList.add('review-hidden');
        });

        var expanded = false;

        if (btn) {
            btn.addEventListener('click', function () {
                expanded = !expanded;
                extraItems.forEach(function (item) {
                    item.classList.toggle('review-hidden', !expanded);
                });
                btn.textContent = expanded ? 'Hide Reviews' : 'Show More Reviews';

                if (!expanded && btnWrap) {
                    btnWrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }
            });
        }
    }

    function init() {
        renderSummary();
        initShowMore();
    }

    document.addEventListener('DOMContentLoaded', init);
})();
