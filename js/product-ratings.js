/* SAVIG STYLE - Connects product cards (home & shop pages) to each
   product's real reviews. Fetches the linked product page, reads its
   actual review ratings via SavigRatings, and updates the card's
   stars + review count to match - so home/shop always reflects the
   real reviews on the product page instead of a hardcoded 5 stars.
*/
(function () {
    'use strict';

    function updateCard(card) {
        var link = card.querySelector('.product-card-link');
        var ratingWrap = card.querySelector('.product-rating');
        if (!link || !ratingWrap || !window.SavigRatings || !window.fetch) return;

        var href = link.getAttribute('href');
        if (!href) return;

        fetch(href)
            .then(function (res) { return res.text(); })
            .then(function (html) {
                var doc = new DOMParser().parseFromString(html, 'text/html');
                var stats = window.SavigRatings.computeStats(doc);
                if (stats.count === 0) return;

                ratingWrap.innerHTML = window.SavigRatings.starsHTML(stats.average);

                var countLabel = ratingWrap.parentElement.querySelector('.rating-count');
                if (!countLabel) {
                    countLabel = document.createElement('span');
                    countLabel.className = 'rating-count';
                    ratingWrap.insertAdjacentElement('afterend', countLabel);
                }
                countLabel.textContent = '(' + stats.count + ')';
            })
            .catch(function () {
                // Leave the card's default stars if the fetch fails
                // (e.g. viewing the file directly instead of via a server).
            });
    }

    function init() {
        var cards = Array.prototype.slice.call(document.querySelectorAll('.product-card'));
        cards.forEach(updateCard);
    }

    document.addEventListener('DOMContentLoaded', init);
})();
