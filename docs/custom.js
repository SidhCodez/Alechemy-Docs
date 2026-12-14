/* ============================================================
   Alchemy Docs — interface enhancements
   - Branded menu bar + sidebar
   - Sidebar prompt filter (⌘K / Ctrl+K)
   - Expand / collapse controls with active-path awareness
   - Reading progress bar
   ============================================================ */

(function () {
    'use strict';

    var SIGIL =
        '<svg class="sigil" viewBox="0 0 32 32" fill="none" aria-hidden="true">' +
        '<path d="M16 2.5 27.5 9.2v13.6L16 29.5 4.5 22.8V9.2L16 2.5Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>' +
        '<path d="M16 8.2 22.4 12v8L16 23.8 9.6 20v-8L16 8.2Z" stroke="currentColor" stroke-opacity="0.42" stroke-width="1"/>' +
        '<circle cx="16" cy="16" r="2.3" fill="currentColor"/>' +
        '</svg>';

    var SEARCH_ICON =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
        'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/></svg>';

    /* ---------- Menu bar brand ---------- */

    function injectMenuBrand() {
        var title = document.querySelector('.menu-title');
        if (!title || title.querySelector('.docs-brand')) return;

        title.innerHTML =
            '<a class="docs-brand" href="/" title="Back to Alchemy Docs">' +
            SIGIL +
            '<span class="docs-brand-name">Alchemy<span class="docs-brand-dot">.</span></span>' +
            '<span class="docs-brand-badge">docs</span>' +
            '</a>';
    }

    /* ---------- Theme labels ---------- */

    function simplifyThemes() {
        var darkButton = document.getElementById('default_theme');
        var lightButton = document.getElementById('light');
        if (darkButton) darkButton.textContent = 'Alchemy Dark';
        if (lightButton) lightButton.textContent = 'Parchment';

        ['rust', 'coal', 'navy', 'ayu'].forEach(function (id) {
            var button = document.getElementById(id);
            var item = button && button.closest('li');
            if (item) item.style.display = 'none';
        });
    }

    /* ---------- Reading progress ---------- */

    function addReadingProgress() {
        if (document.getElementById('reading-progress')) return;

        var bar = document.createElement('div');
        bar.id = 'reading-progress';
        bar.setAttribute('role', 'progressbar');
        bar.setAttribute('aria-label', 'Reading progress');
        bar.setAttribute('aria-valuemin', '0');
        bar.setAttribute('aria-valuemax', '100');
        document.body.appendChild(bar);

        var ticking = false;

        function update() {
            ticking = false;
            var doc = document.documentElement;
            var max = doc.scrollHeight - window.innerHeight;
            var percent = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
            bar.style.width = percent + '%';
            bar.setAttribute('aria-valuenow', String(Math.round(percent)));
        }

        function schedule() {
            if (ticking) return;
            ticking = true;
            window.requestAnimationFrame(update);
        }

        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule, { passive: true });
        update();
    }

    /* ---------- Sidebar ---------- */

    function buildSidebarPanel() {
        var panel = document.createElement('div');
        panel.className = 'sidebar-panel';
        panel.innerHTML =
            '<a class="sidebar-brand" href="/" title="Back to Alchemy Docs">' +
            SIGIL.replace('class="sigil"', '') +
            '<span class="sidebar-brand-name">Alchemy<span class="docs-brand-dot">.</span></span>' +
            '<span class="sidebar-brand-badge">docs</span>' +
            '</a>' +
            '<div class="sidebar-meta">' +
            '<span class="live">Prompt Library</span>' +
            '<span>v1.0</span>' +
            '</div>' +
            '<div class="sidebar-search">' +
            SEARCH_ICON +
            '<input class="sidebar-filter-input" type="search" placeholder="Filter prompts…" ' +
            'aria-label="Filter prompts in the table of contents" autocomplete="off" spellcheck="false" />' +
            '<kbd>⌘K</kbd>' +
            '<button class="sidebar-search-clear" type="button" aria-label="Clear prompt filter">×</button>' +
            '</div>' +
            '<div class="sidebar-toggle-controls">' +
            '<button type="button" data-action="expand" title="Expand all categories">' +
            '<span class="ctrl-icon">⊕</span> Expand</button>' +
            '<button type="button" data-action="collapse" title="Collapse to the active section">' +
            '<span class="ctrl-icon">⊖</span> Collapse</button>' +
            '</div>';

        return panel;
    }

    function buildSidebarFooter() {
        var footer = document.createElement('div');
        footer.className = 'sidebar-foot';
        footer.innerHTML =
            '<span class="live">v1.0 live</span>' +
            '<a href="https://github.com/SidhCodez/Alchemy-Docs" target="_blank" rel="noopener noreferrer">' +
            'GitHub ↗</a>';
        return footer;
    }

    function wireSidebar() {
        var sidebar = document.getElementById('sidebar');
        var scrollbox = sidebar && sidebar.querySelector('.sidebar-scrollbox');
        if (!sidebar || !scrollbox) return;
        if (!scrollbox.querySelector('.chapter')) return;
        if (scrollbox.querySelector('.sidebar-panel')) return;

        markFallbackActive(scrollbox);

        var panel = buildSidebarPanel();
        scrollbox.insertBefore(panel, scrollbox.firstChild);

        if (!sidebar.querySelector('.sidebar-foot')) {
            sidebar.appendChild(buildSidebarFooter());
        }

        var empty = document.createElement('div');
        empty.className = 'sidebar-empty';
        empty.innerHTML =
            '<strong>No prompts found</strong>Try a different phase, category, or keyword.';
        var chapter = scrollbox.querySelector('.chapter');
        if (chapter) {
            scrollbox.insertBefore(empty, chapter);
        } else {
            scrollbox.appendChild(empty);
        }

        wireToggleControls(scrollbox, panel);
        wireFilter(scrollbox, panel, empty);
    }

    function chapterItems(scrollbox) {
        return Array.prototype.slice.call(
            scrollbox.querySelectorAll('li.chapter-item')
        );
    }

    // mdBook nests a section as `<li class="chapter-item">…</li>
    // <li><ol class="section">…</ol></li>`, so the entry that controls a
    // section is the previous sibling of the section's wrapper, not a DOM
    // ancestor. Walk that relationship to recover the visible parent path.
    function entryParent(li) {
        var section = li.closest('ol.section');
        if (!section) return null;
        var wrapper = section.parentElement;
        if (!wrapper) return null;
        var prev = wrapper.previousElementSibling;
        return prev && prev.classList.contains('chapter-item') ? prev : null;
    }

    function expandPath(li) {
        var path = new Set();
        var node = li;
        while (node) {
            path.add(node);
            node = entryParent(node);
        }
        return path;
    }

    // mdBook only auto-marks the first chapter as active when hosted at the
    // domain root. Alchemy Docs is served from /docs/, so mirror that behavior.
    function markFallbackActive(scrollbox) {
        if (scrollbox.querySelector('a.active')) return;
        if (!/\/docs\/(index\.html)?$/i.test(window.location.pathname)) return;

        var first = scrollbox.querySelector('li.chapter-item > a:not(.toggle)');
        if (!first) return;

        first.classList.add('active');
        var item = first.closest('li.chapter-item');
        if (item) {
            expandPath(item).forEach(function (node) {
                node.classList.add('expanded');
            });
        }
    }

    function wireToggleControls(scrollbox, panel) {
        var expand = panel.querySelector('[data-action="expand"]');
        var collapse = panel.querySelector('[data-action="collapse"]');
        var active = scrollbox.querySelector('a.active');
        var activeItem = active ? active.closest('li.chapter-item') : null;

        if (expand) {
            expand.addEventListener('click', function () {
                chapterItems(scrollbox).forEach(function (li) {
                    li.classList.add('expanded');
                });
            });
        }

        if (collapse) {
            collapse.addEventListener('click', function () {
                var path = activeItem ? expandPath(activeItem) : new Set();
                chapterItems(scrollbox).forEach(function (li) {
                    li.classList.toggle('expanded', path.has(li));
                });
            });
        }
    }

    function wireFilter(scrollbox, panel, empty) {
        var input = panel.querySelector('.sidebar-filter-input');
        var clear = panel.querySelector('.sidebar-search-clear');
        if (!input) return;

        var baseline = null;

        function restoreExpanded() {
            if (!baseline) return;
            chapterItems(scrollbox).forEach(function (li) {
                li.classList.toggle('expanded', baseline.has(li));
            });
        }

        function reset() {
            chapterItems(scrollbox).forEach(function (li) {
                li.classList.remove('filter-hidden');
            });
            restoreExpanded();
            baseline = null;
            scrollbox.classList.remove('filtering');
            panel.classList.remove('has-value');
            empty.classList.remove('is-visible');
        }

        function apply(rawQuery) {
            var query = String(rawQuery || '').trim().toLowerCase();

            if (!query) {
                reset();
                return;
            }

            if (!baseline) {
                baseline = new Set(
                    chapterItems(scrollbox).filter(function (li) {
                        return li.classList.contains('expanded');
                    })
                );
            }

            restoreExpanded();

            scrollbox.classList.add('filtering');
            panel.classList.add('has-value');
            scrollbox.scrollTop = 0;

            var items = chapterItems(scrollbox);
            var matches = [];
            var keep = new Set();

            items.forEach(function (li) {
                var ownLink = li.querySelector(':scope > a:not(.toggle)');
                if (
                    ownLink &&
                    ownLink.textContent.toLowerCase().indexOf(query) !== -1
                ) {
                    matches.push(li);
                }
            });

            // Keep every match plus the entries that control its section.
            matches.forEach(function (li) {
                var node = li;
                while (node) {
                    keep.add(node);
                    var parent = entryParent(node);
                    if (!parent) break;
                    parent.classList.add('expanded');
                    node = parent;
                }
            });

            items.forEach(function (li) {
                li.classList.toggle('filter-hidden', !keep.has(li));
            });

            empty.classList.toggle('is-visible', matches.length === 0);
        }

        input.addEventListener('input', function () {
            apply(input.value);
        });

        input.addEventListener('keydown', function (event) {
            if (event.key === 'Escape') {
                input.value = '';
                reset();
                input.blur();
            }
        });

        if (clear) {
            clear.addEventListener('click', function () {
                input.value = '';
                reset();
                input.focus();
            });
        }

        // ⌘K / Ctrl+K focuses the prompt filter.
        document.addEventListener('keydown', function (event) {
            var key = event.key.toLowerCase();
            if (!(event.metaKey || event.ctrlKey) || key !== 'k') return;

            event.preventDefault();

            var anchor = document.getElementById('sidebar-toggle-anchor');
            var toggle = document.getElementById('sidebar-toggle');
            if (anchor && !anchor.checked) {
                if (toggle) {
                    toggle.click();
                } else {
                    anchor.checked = true;
                    anchor.dispatchEvent(new Event('change', { bubbles: true }));
                }
            }

            window.setTimeout(function () {
                input.focus();
                input.select();
            }, 60);
        });
    }

    function whenSidebarReady(callback) {
        var scrollbox = document.querySelector('#sidebar .sidebar-scrollbox');
        if (!scrollbox) return;

        if (scrollbox.querySelector('.chapter')) {
            callback();
            return;
        }

        var done = false;
        function finish() {
            if (done) return;
            if (!scrollbox.querySelector('.chapter')) return;
            done = true;
            observer.disconnect();
            callback();
        }

        var observer = new MutationObserver(finish);
        observer.observe(scrollbox, { childList: true, subtree: true });
        window.setTimeout(finish, 3000);
    }

    /* ---------- Boot ---------- */

    function boot() {
        injectMenuBrand();
        simplifyThemes();
        addReadingProgress();
        whenSidebarReady(wireSidebar);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
