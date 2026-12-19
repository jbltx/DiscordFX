// Copyright (c) Microsoft. All rights reserved. Licensed under the MIT license. See LICENSE file in the project root for full license information.

// Opens or closes the navigation drawer shown on small screens.
function toggleMenu(open) {
    var root = document.documentElement;
    var isOpen = root.classList.contains('menu-open');
    var next = typeof open === 'boolean' ? open : !isOpen;
    if (next === isOpen) return;
    root.classList.toggle('menu-open', next);
    var button = document.getElementById('menu-toggle');
    if (button) button.setAttribute('aria-expanded', String(next));
    // The drawer covers the header, so focus follows it in and back out.
    var target = next ? document.querySelector('.drawer-close') : button;
    if (target) target.focus();
}

document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.documentElement.classList.contains('menu-open')) {
        toggleMenu(false);
    }
});

function toggleTheme() {
    var root = document.documentElement;
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('discordfx-theme', next); } catch (e) {}
}

// With _colorScheme "auto" and no saved choice, follow OS preference changes live.
(function () {
    var root = document.documentElement;
    if (root.getAttribute('data-color-scheme') !== 'auto' || !window.matchMedia) return;
    var query = window.matchMedia('(prefers-color-scheme: light)');
    var onChange = function (e) {
        var saved = null;
        try { saved = localStorage.getItem('discordfx-theme'); } catch (err) {}
        if (saved !== 'light' && saved !== 'dark') {
            root.setAttribute('data-theme', e.matches ? 'light' : 'dark');
        }
    };
    if (query.addEventListener) query.addEventListener('change', onChange);
    else if (query.addListener) query.addListener(onChange);
})();

// "In this article" rail: lists the article's headings and marks the one being read.
(function () {
    var rail = document.getElementById('toc-rail');
    var list = document.getElementById('toc-rail-list');
    var article = document.getElementById('_content');
    if (!rail || !list || !article) return;

    // Use the two highest heading levels the article has below its title.
    var levels = ['H2', 'H3', 'H4'].filter(function (tag) {
        return article.querySelector(tag.toLowerCase() + '[id]');
    }).slice(0, 2);
    if (!levels.length) return;

    var headings = Array.prototype.filter.call(
        article.querySelectorAll(levels.join(',').toLowerCase()),
        function (h) { return h.id; }
    );
    if (headings.length < 2) return;

    var links = headings.map(function (h) {
        var item = document.createElement('li');
        if (h.tagName !== levels[0]) item.className = 'toc-rail-sub';
        var link = document.createElement('a');
        link.href = '#' + h.id;
        link.textContent = h.textContent.trim();
        item.appendChild(link);
        list.appendChild(item);
        return link;
    });
    rail.hidden = false;

    var header = document.querySelector('.site-header');
    var current = -1;
    var queued = false;

    function update() {
        queued = false;
        var line = (header ? header.offsetHeight : 0) + 32;
        var index = 0;
        for (var i = 0; i < headings.length; i++) {
            if (headings[i].getBoundingClientRect().top <= line) index = i;
            else break;
        }
        if (index === current) return;
        if (current >= 0) {
            links[current].classList.remove('active');
            links[current].removeAttribute('aria-current');
        }
        links[index].classList.add('active');
        links[index].setAttribute('aria-current', 'location');
        current = index;
    }

    function schedule() {
        if (queued) return;
        queued = true;
        window.requestAnimationFrame(update);
    }

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();
})();

(function () {
    anchors.options = {
      placement: 'right',
      visible: 'hover'
    };
    anchors.removeAll();
    anchors.add('article h2:not(.no-anchor), article h3:not(.no-anchor), article h4:not(.no-anchor)');
})();
