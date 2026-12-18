// Copyright (c) Microsoft. All rights reserved. Licensed under the MIT license. See LICENSE file in the project root for full license information.

function toggleMenu() {
               
    var x = document.getElementById("sidebar");
    var b = document.getElementById("blackout");

    if (x.style.left === "0px") 
    {
        x.style.left = "-350px";
        b.classList.remove("showThat");
        b.classList.add("hideThat");
    } 
    else 
    {
        x.style.left = "0px";
        b.classList.remove("hideThat");
        b.classList.add("showThat");
    }
}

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
