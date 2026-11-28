/**
 * ANIMATIONS.JS — Modul Animasi Interaktif Gaya Glassy Dashboard V24
 * Sistem Informasi Profil Sekolah SMK Bina Kusuma Nanga Pinoh
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. PAGE PRELOADER & SMOOTH TRANSITION
    const preloader = document.getElementById('pagePreloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('loaded');
        }, 260);
    }

    // 2. DYNAMIC GLASSMORPHISM NAVBAR ON SCROLL
    const navbar = document.getElementById('siteNavbar');
    if (navbar) {
        const handleScroll = () => {
            if (window.scrollY > 30) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
    }

    // 3. HERO TYPEWRITER EFFECT & FLOATING PARALLAX SHAPES
    const typewriterEl = document.getElementById('heroTypewriter');
    if (typewriterEl) {
        const phrases = [
            'Mendidik dengan Hati, Membangun Prestasi.',
            '1. Teknik Komputer dan Jaringan (TKJ)',
            '2. Asisten Keperawatan (Kesehatan)',
            '3. Manajemen Perkantoran Modern',
            '4. Akuntansi & Keuangan Lembaga',
            'Mari Bergabung Bersama SMK Bina Kusuma!'
        ];
        let phraseIdx = 0;
        let charIdx = 0;
        let isDeleting = false;

        const typeLoop = () => {
            const currentPhrase = phrases[phraseIdx];
            if (isDeleting) {
                charIdx--;
            } else {
                charIdx++;
            }
            typewriterEl.textContent = currentPhrase.substring(0, charIdx);

            let speed = isDeleting ? 32 : 62;
            if (!isDeleting && charIdx === currentPhrase.length) {
                speed = 2000;
                isDeleting = true;
            } else if (isDeleting && charIdx === 0) {
                isDeleting = false;
                phraseIdx = (phraseIdx + 1) % phrases.length;
                speed = 320;
            }
            setTimeout(typeLoop, speed);
        };
        typeLoop();
    }

    const parallaxShapes = document.querySelectorAll('[data-parallax]');
    if (parallaxShapes.length > 0) {
        window.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 24;
            const y = (e.clientY / window.innerHeight - 0.5) * 24;
            parallaxShapes.forEach((shape) => {
                const factor = parseFloat(shape.getAttribute('data-parallax')) || 1;
                shape.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
            });
        }, { passive: true });
    }

    // 4. STAGGERED SCROLL-REVEAL (IntersectionObserver)
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && revealEls.length > 0) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const delay = entry.target.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        entry.target.classList.add('is-visible');
                    }, parseInt(delay, 10));
                }
            });
        }, { threshold: 0.12 });

        revealEls.forEach((el) => revealObserver.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    // 5. FRAMER-MOTION STYLE 3D SPRING HOVER & TAP MICRO-INTERACTION
    const tiltCards = document.querySelectorAll('[data-tilt]');
    tiltCards.forEach((card) => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -4.5;
            const rotateY = ((x - centerX) / centerX) * 4.5;
            card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px) scale(1.014)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)';
        });
        card.addEventListener('mousedown', () => {
            card.style.transform = 'perspective(900px) scale(0.98)';
        });
        card.addEventListener('mouseup', () => {
            card.style.transform = 'perspective(900px) translateY(-6px) scale(1.014)';
        });
    });

    // 5B. GLASSY DASHBOARD V24 STAGGERED ENTRANCE (Tanpa Cahaya Kursor)
    const glassCards = document.querySelectorAll('.glassy-coral-banner, .stat-box, .panel-card, .hero-stat-card');
    glassCards.forEach((card, idx) => {
        card.style.animation = `glassyCardEntrance 0.58s cubic-bezier(0.16, 1, 0.3, 1) ${(idx * 0.065).toFixed(2)}s both`;
    });

    // 5C. AUTO-INJECT MINI SVG SPARKLINE WAVES ON HOMEPAGE HERO STAT CARDS
    const heroStatCards = document.querySelectorAll('.hero-stat-card');
    const heroWavePaths = [
        { d: 'M2,20 C18,18 28,8 46,12 C64,16 78,4 98,6', color: '#982323' },
        { d: 'M2,18 C22,10 38,16 58,8 C78,2 88,10 98,4', color: '#E55640' },
        { d: 'M2,20 C20,12 40,18 62,8 C80,2 90,8 98,4', color: '#EC802D' },
        { d: 'M2,18 C24,20 44,6 66,10 C82,14 90,4 98,4', color: '#E55640' }
    ];
    heroStatCards.forEach((card, idx) => {
        if (!card.querySelector('.sparkline-svg')) {
            const wave = heroWavePaths[idx % heroWavePaths.length];
            const svgNS = 'http://www.w3.org/2000/svg';
            const svg = document.createElementNS(svgNS, 'svg');
            svg.setAttribute('viewBox', '0 0 100 24');
            svg.setAttribute('class', 'sparkline-svg');
            svg.style.width = '100%';
            svg.style.height = '22px';
            svg.style.marginTop = '6px';
            const path = document.createElementNS(svgNS, 'path');
            path.setAttribute('d', wave.d);
            path.setAttribute('stroke', wave.color);
            path.setAttribute('fill', 'none');
            path.setAttribute('stroke-width', '2.2');
            path.setAttribute('stroke-linecap', 'round');
            path.setAttribute('class', 'sparkline-path');
            path.style.strokeDasharray = '160';
            path.style.strokeDashoffset = '160';
            path.style.transition = 'stroke-dashoffset 1.4s cubic-bezier(0.22, 1, 0.36, 1)';
            svg.appendChild(path);
            card.appendChild(svg);
        }
    });

    // 5D. ANIMATE SVG SPARKLINES, CIRCULAR GAUGE RINGS, PROGRESS BARS & DONUT CHART
    const animateSvgWidgets = () => {
        // Sparkline Paths
        document.querySelectorAll('.sparkline-path').forEach((path, i) => {
            setTimeout(() => {
                path.style.strokeDashoffset = '0';
            }, 180 + i * 110);
        });

        // Replay sparkline wave on stat card hover
        document.querySelectorAll('.stat-box, .hero-stat-card').forEach((box) => {
            box.addEventListener('mouseenter', () => {
                const p = box.querySelector('.sparkline-path');
                if (p) {
                    p.style.transition = 'none';
                    p.style.strokeDashoffset = '180';
                    void p.getBoundingClientRect();
                    p.style.transition = 'stroke-dashoffset 0.9s cubic-bezier(0.22, 1, 0.36, 1)';
                    p.style.strokeDashoffset = '0';
                }
            });
        });

        // Circular Progress Ring (Glassy Coral Hero Card)
        document.querySelectorAll('[data-ring-percent]').forEach((circle) => {
            const pct = parseFloat(circle.getAttribute('data-ring-percent')) || 0;
            const r = parseFloat(circle.getAttribute('r')) || 48;
            const circum = 2 * Math.PI * r;
            circle.style.strokeDasharray = `${circum.toFixed(2)}`;
            setTimeout(() => {
                const offset = circum - (pct / 100) * circum;
                circle.style.strokeDashoffset = `${offset.toFixed(2)}`;
            }, 240);
        });

        // Horizontal Progress Bars
        document.querySelectorAll('.animated-bar-fill').forEach((bar, i) => {
            const targetW = bar.getAttribute('data-target-width') || '0%';
            setTimeout(() => {
                bar.style.width = targetW;
            }, 220 + i * 100);
        });

        // Donut Chart Segments
        const donutSegments = document.querySelectorAll('.donut-segment');
        const donutCenterInfo = document.getElementById('donutCenterInfo');
        const defaultCenterHtml = donutCenterInfo ? donutCenterInfo.innerHTML : '';

        donutSegments.forEach((seg, i) => {
            const targetDash = seg.getAttribute('data-dasharray');
            if (targetDash) {
                setTimeout(() => {
                    seg.setAttribute('stroke-dasharray', targetDash);
                }, 260 + i * 120);
            }
            seg.addEventListener('mouseenter', () => {
                donutSegments.forEach((s) => s.classList.remove('highlighted'));
                seg.classList.add('highlighted');
                if (donutCenterInfo) {
                    const lbl = seg.getAttribute('data-label') || '';
                    const hits = seg.getAttribute('data-hits') || '';
                    donutCenterInfo.innerHTML = `
                        <div class="donut-center-num" style="font-size:0.95rem;color:#982323;">${hits}</div>
                        <div class="donut-center-label" style="max-width:95px;line-height:1.2;">${lbl}</div>
                    `;
                }
            });
            seg.addEventListener('mouseleave', () => {
                seg.classList.remove('highlighted');
                if (donutCenterInfo) donutCenterInfo.innerHTML = defaultCenterHtml;
            });
        });

        // Legend Hover -> Highlight Donut Segment
        document.querySelectorAll('.donut-legend-item').forEach((item) => {
            item.addEventListener('mouseenter', () => {
                const idx = parseInt(item.getAttribute('data-highlight-idx'), 10);
                if (!isNaN(idx) && donutSegments[idx]) {
                    donutSegments[idx].dispatchEvent(new Event('mouseenter'));
                }
            });
            item.addEventListener('mouseleave', () => {
                const idx = parseInt(item.getAttribute('data-highlight-idx'), 10);
                if (!isNaN(idx) && donutSegments[idx]) {
                    donutSegments[idx].dispatchEvent(new Event('mouseleave'));
                }
            });
        });
    };
    animateSvgWidgets();

    // 5E. INTERACTIVE FILTER PILLS FOR PEMINATAN JURUSAN (Morphing Bars & Numbers)
    const statPillBtns = document.querySelectorAll('[data-stat-mode]');
    const barRows = document.querySelectorAll('.interactive-bar-row');
    if (statPillBtns.length > 0 && barRows.length > 0) {
        statPillBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                statPillBtns.forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');
                const mode = btn.getAttribute('data-stat-mode');

                barRows.forEach((row, idx) => {
                    const basePct = parseFloat(row.getAttribute('data-persen')) || 25;
                    let views = parseInt(row.getAttribute('data-views-all'), 10) || 0;
                    let pct = basePct;

                    if (mode === 'mobile') {
                        views = parseInt(row.getAttribute('data-views-mobile'), 10) || 0;
                        pct = Math.min(96, Math.round((basePct * 1.12 + (idx % 2 === 0 ? 4 : -2)) * 10) / 10);
                    } else if (mode === 'luar') {
                        views = parseInt(row.getAttribute('data-views-luar'), 10) || 0;
                        pct = Math.min(96, Math.round((basePct * 1.05 + (idx === 0 ? 6 : -1.5)) * 10) / 10);
                    }

                    const labelEl = row.querySelector('.bar-value-label');
                    const fillEl = row.querySelector('.animated-bar-fill');
                    if (labelEl) {
                        labelEl.textContent = `${views} kunjungan (${pct}%)`;
                    }
                    if (fillEl) {
                        fillEl.style.width = '8%';
                        setTimeout(() => {
                            fillEl.style.width = `${pct}%`;
                        }, 90 + idx * 60);
                    }
                });
            });
        });
    }

    // 5F. COLLAPSIBLE GLASSY SIDEBAR TOGGLE (Mirip Slide-In Sidebar di Video 00:02)
    const sidebarToggleBtn = document.getElementById('dashboardSidebarToggle');
    const dashboardLayout = document.getElementById('dashboardLayout');
    if (sidebarToggleBtn && dashboardLayout) {
        sidebarToggleBtn.addEventListener('click', () => {
            dashboardLayout.classList.toggle('sidebar-collapsed');
        });
    }

    // 6. ANIMATED NUMBER COUNTER
    const counters = document.querySelectorAll('[data-counter]');
    if (counters.length > 0) {
        const runCounter = (el) => {
            const target = parseInt(el.getAttribute('data-counter'), 10) || 0;
            const suffix = el.getAttribute('data-suffix') || '';
            const duration = 1350;
            const startTime = performance.now();

            const step = (now) => {
                const progress = Math.min((now - startTime) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                const val = Math.floor(eased * target);
                el.textContent = val.toLocaleString('id-ID') + suffix;
                if (progress < 1) {
                    requestAnimationFrame(step);
                } else {
                    el.textContent = target.toLocaleString('id-ID') + suffix;
                }
            };
            requestAnimationFrame(step);
        };

        if ('IntersectionObserver' in window) {
            const counterObs = new IntersectionObserver((entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        runCounter(entry.target);
                        obs.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.2 });
            counters.forEach((c) => counterObs.observe(c));
        } else {
            counters.forEach(runCounter);
        }
    }

    // 7. ANNOUNCEMENT LIVE COUNTDOWN TIMER (KF-06)
    const countdownEls = document.querySelectorAll('[data-countdown]');
    if (countdownEls.length > 0) {
        const updateCountdowns = () => {
            const now = new Date().getTime();
            countdownEls.forEach((el) => {
                const endDateStr = el.getAttribute('data-countdown');
                if (!endDateStr) return;
                const targetTime = new Date(endDateStr + 'T23:59:59').getTime();
                const diff = targetTime - now;

                if (diff <= 0) {
                    el.innerHTML = '<i class="fas fa-clock"></i> Masa Tayang Berakhir';
                } else {
                    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
                    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
                    el.innerHTML = `<i class="fas fa-hourglass-half"></i> Aktif: ${days} Hari ${hours} Jam ${mins} Menit lagi`;
                }
            });
        };
        updateCountdowns();
        setInterval(updateCountdowns, 30000);
    }

    // 8. INTERACTIVE VIRTUAL TOUR LIGHTBOX & POSTER MODAL
    const lightbox = document.getElementById('globalLightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxDesc = document.getElementById('lightboxDesc');
    const lightboxClose = document.getElementById('lightboxClose');

    window.openLightbox = (imgSrc, title, desc = '') => {
        if (!lightbox) return;
        lightboxImg.src = imgSrc;
        lightboxTitle.textContent = title || 'Dokumentasi SMK Bina Kusuma';
        lightboxDesc.textContent = desc || '';
        lightbox.classList.add('active');
    };

    document.addEventListener('click', (e) => {
        const trigger = e.target.closest('[data-lightbox]');
        if (trigger) {
            e.preventDefault();
            const src = trigger.getAttribute('data-lightbox');
            const title = trigger.getAttribute('data-title') || '';
            const desc = trigger.getAttribute('data-desc') || '';
            window.openLightbox(src, title, desc);
        }
    });

    if (lightboxClose && lightbox) {
        lightboxClose.addEventListener('click', () => lightbox.classList.remove('active'));
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) lightbox.classList.remove('active');
        });
    }

    // 9. INTERACTIVE ORGANIZATION TREE HIGHLIGHT (KF-01)
    const orgNodes = document.querySelectorAll('.org-node-card');
    const orgDetailBox = document.getElementById('orgDetailInfoBox');
    if (orgNodes.length > 0) {
        orgNodes.forEach((node) => {
            node.addEventListener('click', () => {
                orgNodes.forEach((n) => n.classList.remove('active-node'));
                node.classList.add('active-node');
                const nama = node.getAttribute('data-nama');
                const jabatan = node.getAttribute('data-jabatan');
                const tugas = node.getAttribute('data-tugas');
                if (orgDetailBox) {
                    orgDetailBox.style.animation = 'none';
                    void orgDetailBox.getBoundingClientRect();
                    orgDetailBox.style.animation = 'glassyCardEntrance 0.45s cubic-bezier(0.16, 1, 0.3, 1) both';
                    orgDetailBox.innerHTML = `
                        <div style="display:flex;align-items:center;gap:1rem;flex-wrap:wrap;">
                            <div style="background:#982323;color:#FFFFFF;width:46px;height:46px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:1.3rem;">
                                <i class="fas fa-chalkboard-teacher"></i>
                            </div>
                            <div>
                                <h4 style="color:#2B1111;margin-bottom:0.15rem;">${nama} — ${jabatan}</h4>
                                <p style="font-size:0.9rem;color:#4A2C2A;margin:0;">${tugas}</p>
                            </div>
                        </div>
                    `;
                }
            });
        });
    }

    // 10. GLASSY NAVBAR V10 — SPRING SLIDING PILL & MORPHING MEGA-DROPDOWN
    document.querySelectorAll('.v10-glass-shell').forEach((shell) => {
        const track = shell.querySelector('.v10-nav-track');
        const pill = shell.querySelector('.v10-sliding-pill');
        const navLinks = shell.querySelectorAll('.v10-nav-link');
        const megaTrigger = shell.querySelector('[data-v10-mega-trigger]');
        const mobileTrigger = shell.querySelector('[data-v10-mobile-toggle]');
        let closeTimer = null;

        const movePillTo = (targetEl) => {
            if (!pill || !track || !targetEl) return;
            const trackRect = track.getBoundingClientRect();
            const elRect = targetEl.getBoundingClientRect();
            if (elRect.width === 0) return;
            const leftOffset = elRect.left - trackRect.left;
            pill.style.width = `${elRect.width}px`;
            pill.style.transform = `translateX(${leftOffset}px)`;
            pill.style.opacity = '1';
        };

        const getAnchorLink = () => {
            if (shell.classList.contains('mega-open') && megaTrigger) {
                return megaTrigger;
            }
            return shell.querySelector('.v10-nav-link.active') || navLinks[0] || null;
        };

        const openMega = () => {
            if (closeTimer) clearTimeout(closeTimer);
            shell.classList.add('mega-open');
            if (megaTrigger) {
                megaTrigger.classList.add('mega-trigger-open');
                megaTrigger.setAttribute('aria-expanded', 'true');
                movePillTo(megaTrigger);
            }
        };

        const closeMega = () => {
            shell.classList.remove('mega-open');
            if (megaTrigger) {
                megaTrigger.classList.remove('mega-trigger-open');
                megaTrigger.setAttribute('aria-expanded', 'false');
            }
            const activeEl = shell.querySelector('.v10-nav-link.active');
            if (activeEl) {
                movePillTo(activeEl);
            } else if (pill) {
                pill.style.opacity = '0';
            }
        };

        // Initial active pill position (after fonts settle)
        const syncInitialPill = () => {
            const anchor = getAnchorLink();
            if (anchor) movePillTo(anchor);
        };
        requestAnimationFrame(syncInitialPill);
        window.addEventListener('load', syncInitialPill);
        window.addEventListener('resize', syncInitialPill);

        navLinks.forEach((link) => {
            link.addEventListener('mouseenter', () => {
                if (closeTimer) clearTimeout(closeTimer);
                movePillTo(link);
                if (link === megaTrigger) {
                    openMega();
                } else if (shell.classList.contains('mega-open')) {
                    closeMega();
                    movePillTo(link);
                }
            });
        });

        if (track) {
            track.addEventListener('mouseleave', () => {
                if (!shell.classList.contains('mega-open')) {
                    const activeEl = shell.querySelector('.v10-nav-link.active');
                    if (activeEl) movePillTo(activeEl);
                    else if (pill) pill.style.opacity = '0';
                }
            });
        }

        if (megaTrigger) {
            megaTrigger.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                if (shell.classList.contains('mega-open')) {
                    closeMega();
                } else {
                    openMega();
                }
            });
        }

        if (mobileTrigger) {
            mobileTrigger.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                if (shell.classList.contains('mega-open')) {
                    closeMega();
                } else {
                    openMega();
                }
            });
        }

        shell.addEventListener('mouseenter', () => {
            if (closeTimer) clearTimeout(closeTimer);
        });

        shell.addEventListener('mouseleave', () => {
            if (shell.classList.contains('mega-open')) {
                closeTimer = setTimeout(closeMega, 180);
            }
        });

        document.addEventListener('click', (e) => {
            if (shell.classList.contains('mega-open') && !shell.contains(e.target)) {
                closeMega();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && shell.classList.contains('mega-open')) {
                closeMega();
            }
        });
    });

    // 11. GLASSY DASHBOARD V24 — COLLAPSIBLE PUSH-REFLOW LEFT SIDEBAR & LIVE SEARCH
    const dashLayout = document.querySelector('.dashboard-layout');
    const dashToggles = document.querySelectorAll('[data-v24-dash-toggle]');
    const dashBackdrop = document.getElementById('v24DashBackdrop');
    const dashSearchInput = document.getElementById('v24DashSearchInput');

    if (dashLayout && dashToggles.length > 0) {
        const setSidebarState = (open) => {
            dashLayout.classList.toggle('v24-sidebar-open', open);
            dashToggles.forEach((btn) => {
                if (btn.classList.contains('v24-sidebar-toggle-btn')) {
                    btn.classList.toggle('is-active', open);
                }
            });
            // Sinkron ulang posisi sliding pill di navbar setelah animasi reflow
            setTimeout(() => {
                window.dispatchEvent(new Event('resize'));
            }, 460);
        };

        dashToggles.forEach((btn) => {
            btn.addEventListener('click', () => {
                const isOpen = dashLayout.classList.contains('v24-sidebar-open');
                setSidebarState(!isOpen);
            });
        });

        if (dashBackdrop) {
            dashBackdrop.addEventListener('click', () => setSidebarState(false));
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && dashLayout.classList.contains('v24-sidebar-open')) {
                setSidebarState(false);
            }
        });

        if (dashSearchInput) {
            dashSearchInput.addEventListener('input', () => {
                const q = dashSearchInput.value.toLowerCase().trim();
                dashLayout.querySelectorAll('.v24-dash-item').forEach((item) => {
                    item.style.display = !q || item.textContent.toLowerCase().includes(q) ? 'flex' : 'none';
                });
            });
        }
    }
});
