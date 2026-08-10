/* SAVIG STYLE - Shared review rating helpers
   Used by reviews.js (product pages) and product-ratings.js (home/shop
   product cards) so both calculate and render star ratings the same way.
*/
(function (global) {
    'use strict';

    var STAR_PATH = 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z';
    var FILLED_COLOR = '#f5a623';
    var EMPTY_COLOR = '#d4d4d4';

    // Reads the real review-item ratings inside `root` (a document or element)
    // and returns { average, count }. This is the single source of truth for
    // a product's rating - it is never hardcoded.
    function computeStats(root) {
        var items = Array.prototype.slice.call(root.querySelectorAll('.reviews-section .review-item'));
        var total = 0;
        var count = 0;

        items.forEach(function (item) {
            var header = item.querySelector('.review-header .product-rating');
            if (!header) return;
            var stars = Array.prototype.slice.call(header.querySelectorAll('svg'));
            var filled = 0;
            stars.forEach(function (svg) {
                var style = svg.getAttribute('style') || '';
                if (style.indexOf('fill:#d4d4d4') === -1) filled++;
            });
            total += filled;
            count++;
        });

        return {
            average: count > 0 ? total / count : 0,
            count: count
        };
    }

    function starSVG(color, size) {
        var sizeAttr = size ? ' width="' + size + '" height="' + size + '"' : '';
        return '<svg viewBox="0 0 24 24"' + sizeAttr + ' style="fill:' + color + ';"><path d="' + STAR_PATH + '" /></svg>';
    }

    // Renders `average` (e.g. 4.667) as 5 stars, filling each one
    // proportionally to how much of it the average "covers" - a 0.667
    // partial star is rendered ~67% filled instead of being rounded away.
    // This keeps the icons honest with the "X out of 5" text next to them.
    function starsHTML(average, size) {
        var px = size || 14; // matches the default .product-rating svg CSS size
        var html = '';

        for (var i = 0; i < 5; i++) {
            var fraction = Math.max(0, Math.min(1, average - i));

            if (fraction <= 0) {
                html += starSVG(EMPTY_COLOR, size);
            } else if (fraction >= 1) {
                html += starSVG(FILLED_COLOR, size);
            } else {
                var pct = Math.round(fraction * 1000) / 10; // e.g. 66.7
                html += '<span style="position:relative;display:inline-block;width:' + px + 'px;height:' + px + 'px;vertical-align:middle;line-height:0;">' +
                    '<span style="position:absolute;top:0;left:0;width:100%;height:100%;">' + starSVG(EMPTY_COLOR, size) + '</span>' +
                    '<span style="position:absolute;top:0;left:0;width:' + pct + '%;height:100%;overflow:hidden;">' + starSVG(FILLED_COLOR, size) + '</span>' +
                    '</span>';
            }
        }
        return html;
    }

    global.SavigRatings = {
        computeStats: computeStats,
        starsHTML: starsHTML
    };
})(window);
