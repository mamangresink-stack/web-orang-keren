/**
 * MAIN.JS — Glassy Sidebar V24 Drawer, Live Search Guru, Filter Prestasi & Filter Berita Statis (GitHub Pages)
 */

document.addEventListener('DOMContentLoaded', () => {
    const drawerToggle = document.getElementById('drawerMenuToggle');
    const drawerEl = document.getElementById('navDrawer');
    const drawerBackdrop = document.getElementById('navDrawerBackdrop');
    const drawerClose = document.getElementById('navDrawerClose');
    const drawerSearch = document.getElementById('drawerSearchInput');

    const openDrawer = () => {
        if (!drawerEl || !drawerBackdrop) return;
        drawerEl.classList.add('open');
        drawerBackdrop.classList.add('open');
        if (drawerToggle) drawerToggle.classList.add('is-active');
        drawerEl.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };

    const closeDrawer = () => {
        if (!drawerEl || !drawerBackdrop) return;
        drawerEl.classList.remove('open');
        drawerBackdrop.classList.remove('open');
        if (drawerToggle) drawerToggle.classList.remove('is-active');
        drawerEl.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    if (drawerToggle) {
        drawerToggle.addEventListener('click', () => {
            if (drawerEl && drawerEl.classList.contains('open')) {
                closeDrawer();
            } else {
                openDrawer();
            }
        });
    }
    if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeDrawer();
    });

    if (drawerSearch && drawerEl) {
        drawerSearch.addEventListener('input', () => {
            const q = drawerSearch.value.toLowerCase().trim();
            drawerEl.querySelectorAll('.nav-drawer-item').forEach((item) => {
                const txt = item.textContent.toLowerCase();
                item.style.display = !q || txt.includes(q) ? 'flex' : 'none';
            });
        });
    }

    const searchGuruInput = document.getElementById('searchGuruInput');
    const filterGuruBtns = document.querySelectorAll('[data-filter-guru]');
    const guruCards = document.querySelectorAll('.guru-item-card');
    const guruCountBadge = document.getElementById('guruCountBadge');

    if (guruCards.length > 0 && (searchGuruInput || filterGuruBtns.length > 0)) {
        let activeCategory = 'semua';

        const filterTeachers = () => {
            const query = (searchGuruInput ? searchGuruInput.value : '').toLowerCase().trim();
            let visibleCount = 0;

            guruCards.forEach((card) => {
                const name = (card.getAttribute('data-name') || '').toLowerCase();
                const role = (card.getAttribute('data-role') || '').toLowerCase();
                const mapel = (card.getAttribute('data-mapel') || '').toLowerCase();
                const cat = (card.getAttribute('data-category') || '').toLowerCase();

                const matchCat = activeCategory === 'semua' || cat === activeCategory.toLowerCase();
                const matchQuery = !query || name.includes(query) || role.includes(query) || mapel.includes(query);

                if (matchCat && matchQuery) {
                    card.style.display = 'flex';
                    card.style.animation = 'none';
                    void card.getBoundingClientRect();
                    card.style.animation = `glassyCardEntrance 0.48s cubic-bezier(0.16, 1, 0.3, 1) ${(visibleCount * 0.045).toFixed(2)}s both`;
                    visibleCount++;
                } else {
                    card.style.display = 'none';
                }
            });

            if (guruCountBadge) {
                guruCountBadge.textContent = `Menampilkan ${visibleCount} Guru & Tenaga Kependidikan`;
            }
        };

        if (searchGuruInput) {
            searchGuruInput.addEventListener('input', filterTeachers);
        }

        filterGuruBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                filterGuruBtns.forEach((b) => {
                    b.classList.remove('btn-primary');
                    b.classList.add('btn-outline');
                });
                btn.classList.remove('btn-outline');
                btn.classList.add('btn-primary');
                activeCategory = btn.getAttribute('data-filter-guru') || 'semua';
                filterTeachers();
            });
        });
    }

    const filterPrestasiBtns = document.querySelectorAll('[data-filter-prestasi]');
    const prestasiCards = document.querySelectorAll('.prestasi-item-card');
    if (filterPrestasiBtns.length > 0 && prestasiCards.length > 0) {
        filterPrestasiBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                filterPrestasiBtns.forEach((b) => {
                    b.classList.remove('btn-crimson');
                    b.classList.add('btn-outline');
                });
                btn.classList.remove('btn-outline');
                btn.classList.add('btn-crimson');
                const cat = btn.getAttribute('data-filter-prestasi');
                let visIdx = 0;
                prestasiCards.forEach((c) => {
                    if (cat === 'semua' || c.getAttribute('data-kategori') === cat) {
                        c.style.display = 'flex';
                        c.style.animation = 'none';
                        void c.getBoundingClientRect();
                        c.style.animation = `glassyCardEntrance 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${(visIdx * 0.07).toFixed(2)}s both`;
                        visIdx++;
                    } else {
                        c.style.display = 'none';
                    }
                });
            });
        });
    }

    const artikelSection = document.getElementById('artikel-berita');
    if (artikelSection) {
        const beritaLinks = artikelSection.querySelectorAll('a[href*="berita.html"]');
        const beritaArticles = artikelSection.querySelectorAll('article.teacher-card');

        const applyBeritaFilter = (kategori) => {
            beritaLinks.forEach((lnk) => {
                const href = lnk.getAttribute('href') || '';
                const isAll = !href.includes('kategori=');
                const matches = (kategori === '' && isAll) || (kategori !== '' && href.includes('kategori=' + kategori));
                lnk.classList.toggle('btn-primary', matches);
                lnk.classList.toggle('btn-outline', !matches);
            });
            beritaArticles.forEach((art) => {
                const badge = art.querySelector('.teacher-category-badge');
                const badgeText = badge ? badge.textContent.trim() : '';
                if (!kategori || badgeText.toLowerCase() === kategori.toLowerCase()) {
                    art.style.display = 'flex';
                } else {
                    art.style.display = 'none';
                }
            });
        };

        beritaLinks.forEach((lnk) => {
            lnk.addEventListener('click', (e) => {
                const href = lnk.getAttribute('href') || '';
                if (!href.includes('berita.html')) return;
                e.preventDefault();
                const m = href.match(/kategori=([^#&]+)/);
                applyBeritaFilter(m ? decodeURIComponent(m[1]) : '');
            });
        });

        const urlParams = new URLSearchParams(window.location.search);
        const initKat = urlParams.get('kategori') || '';
        if (initKat) applyBeritaFilter(initKat);
    }
});
