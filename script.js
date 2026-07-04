// script.js - Message_Ko

document.addEventListener('DOMContentLoaded', () => {

    // ==================== CONFIGURATION GITHUB ====================
    const GITHUB_USERNAME = "Ruphin87";   // ← À CHANGER
    const GITHUB_REPO = "App_message_mobile";     // ← À CHANGER

    const API_LATEST = `https://api.github.com/repos/${GITHUB_USERNAME}/${GITHUB_REPO}/releases/latest`;

    // ==================== MENU MOBILE ====================
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    document.querySelectorAll('#nav-menu a').forEach(link => {
        link.addEventListener('click', () => navMenu.classList.remove('active'));
    });

    // ==================== SMOOTH SCROLL ====================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ==================== BACK TO TOP ====================
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        backToTop.style.display = window.scrollY > 500 ? 'flex' : 'none';
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ==================== ICÔNES (inline SVG, cohérentes avec le thème) ====================
    const icons = {
        chat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>`,
        call: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z"></path></svg>`,
        file: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.44 11.05 12.25 20.24a5.5 5.5 0 0 1-7.78-7.78l9.19-9.19a3.67 3.67 0 0 1 5.19 5.19l-9.2 9.19a1.83 1.83 0 0 1-2.6-2.6l8.49-8.48"></path></svg>`,
        notification: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9z"></path><path d="M13.73 21a1.94 1.94 0 0 1-3.46 0"></path></svg>`,
        search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg>`,
        security: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 4 6v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V6l-8-4z"></path></svg>`
    };

    // ==================== FEATURES ====================
    const features = [
        { icon: 'chat', title: "Chat Privé", desc: "Messagerie instantanée avec historique complet et chiffrement des conversations." },
        { icon: 'call', title: "Appels Audio & Vidéo", desc: "Communication en temps réel et sans coupure grâce à la technologie WebRTC." },
        { icon: 'file', title: "Partage de Fichiers", desc: "Envoyez photos, PDFs, documents et messages audio en quelques secondes." },
        { icon: 'notification', title: "Notifications Push", desc: "Soyez notifié instantanément dès qu'un message ou un appel arrive." },
        { icon: 'search', title: "Recherche Utilisateurs", desc: "Trouvez et ajoutez facilement vos contacts pour démarrer une conversation." },
        { icon: 'security', title: "Sécurité Avancée", desc: "Chiffrement des données et protection renforcée de votre vie privée." }
    ];

    const featuresGrid = document.getElementById('features-grid');
    features.forEach(f => {
        const card = document.createElement('div');
        card.className = 'feature-card';
        card.innerHTML = `
            <div class="feature-icon">${icons[f.icon] || ''}</div>
            <h3>${f.title}</h3>
            <p>${f.desc}</p>
        `;
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
            card.style.setProperty('--my', `${e.clientY - rect.top}px`);
        });
        featuresGrid.appendChild(card);
    });

    // ==================== TEAM CARDS ====================
    const teamMembers = [
        {
            name: "Développeur 1",
            role: "Flutter & Interface Utilisateur",
            img: "icons/dev1.png",
            github: "https://github.com/Henry-94"
        },
        {
            name: "Développeur 2",
            role: "Backend • Supabase • WebRTC",
            img: "icons/dev2.png",
            github: "https://github.com/Ruphin87"
        }
    ];

    const teamGrid = document.getElementById('team-grid');
    teamMembers.forEach(member => {
        const card = document.createElement('div');
        card.className = 'dev-card';
        card.innerHTML = `
            <div class="dev-image-wrap">
                <img src="${member.img}" alt="${member.name}" class="dev-image">
            </div>
            <h3>${member.name}</h3>
            <p class="dev-role">${member.role}</p>
            <div class="dev-links">
                <a class="dev-link" href="${member.github}" target="_blank" rel="noopener" aria-label="GitHub de ${member.name}">
                    <img src="icons/github.svg" alt="">
                </a>
            </div>
        `;
        teamGrid.appendChild(card);
    });

    // ==================== GITHUB LATEST RELEASE ====================
    async function fetchLatestRelease() {
        const versionContainer = document.getElementById('latest-version');

        try {
            const res = await fetch(API_LATEST);
            if (!res.ok) throw new Error("Impossible de récupérer les informations");

            const release = await res.json();

            versionContainer.innerHTML = `
                <div class="version-badge">
                    <strong>Version ${release.tag_name}</strong> — publiée le ${new Date(release.published_at).toLocaleDateString('fr-FR')}
                </div>
                <p class="release-notes">${release.body ? release.body.substring(0, 200) + '...' : ''}</p>
            `;
        } catch (err) {
            versionContainer.innerHTML = `
                <div class="version-badge" style="background: rgba(239,68,68,0.1); border-color: rgba(239,68,68,0.35); color:#f87171;">
                    Impossible de récupérer la version. Vérifiez la configuration GitHub.
                </div>
            `;
        }
    }

    // ==================== DOWNLOAD APK ====================
    window.downloadLatestAPK = async function() {
        const buttons = document.querySelectorAll('.btn-primary');
        const originals = Array.from(buttons).map(b => b.innerHTML);
        buttons.forEach(b => { b.disabled = true; b.innerHTML = 'Préparation du téléchargement...'; });

        try {
            const res = await fetch(API_LATEST);
            const release = await res.json();

            const apk = release.assets.find(asset => asset.name.toLowerCase().endsWith('.apk'));

            if (apk) {
                window.location.href = apk.browser_download_url;
            } else {
                alert("Aucun fichier APK trouvé pour cette version.");
            }
        } catch (e) {
            alert("Erreur lors du téléchargement. Veuillez réessayer.");
        } finally {
            buttons.forEach((b, i) => { b.disabled = false; b.innerHTML = originals[i]; });
        }
    };

    // ==================== FAQ ====================
    const faqData = [
        { q: "Comment installer l'application ?", a: "Téléchargez l'APK puis activez l'installation depuis des sources inconnues dans les paramètres de votre téléphone." },
        { q: "L'application est-elle gratuite ?", a: "Oui, Message_Ko est entièrement gratuit." },
        { q: "Quelles sont les technologies utilisées ?", a: "L'application est developpé en flutter" },
        { q: "Les appels vidéo fonctionnent-ils ?", a: "Oui, les appels audio et vidéo sont supportés via WebRTC." }
    ];

    const faqList = document.getElementById('faq-list');
    faqData.forEach(item => {
        const div = document.createElement('div');
        div.className = 'faq-item';
        div.innerHTML = `
            <div class="faq-question">
                <span>${item.q}</span>
                <span class="faq-toggle">+</span>
            </div>
            <div class="faq-answer">${item.a}</div>
        `;
        faqList.appendChild(div);
    });

    // FAQ Accordion
    document.querySelectorAll('.faq-question').forEach(q => {
        q.addEventListener('click', () => {
            const item = q.closest('.faq-item');
            const wasOpen = item.classList.contains('open');
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
            if (!wasOpen) item.classList.add('open');
        });
    });

    // ==================== INITIALISATION ====================
    fetchLatestRelease();
});
