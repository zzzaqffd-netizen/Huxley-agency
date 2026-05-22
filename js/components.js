const Components = {
    header(currentPath) {
        const isServices = currentPath.startsWith('/services');
        const navLinks = [
            { href: '#/', label: 'Home', active: currentPath === '/' || currentPath === '' },
            { href: '#/about', label: 'About Us', active: currentPath === '/about' },
            { 
                href: '#/services', label: 'Services', active: isServices,
                dropdown: [
                    { href: '#/services/web', label: 'Web Development' },
                    { href: '#/services/design', label: 'UI/UX Design' },
                    { href: '#/services/marketing', label: 'Digital Marketing' },
                    { href: '#/services/branding', label: 'Branding' }
                ]
            },
            { href: '#/work', label: 'Work', active: currentPath.startsWith('/work') },
            { href: '#/team', label: 'Team', active: currentPath === '/team' },
            { href: '#/insights', label: 'Insights', active: currentPath === '/insights' },
            { href: '#/careers', label: 'Careers', active: currentPath === '/careers' },
            { href: '#/pricing', label: 'Pricing', active: currentPath === '/pricing' },
        ];

        return `
            <header class="header" id="main-header">
                <div class="header-inner">
                    <a href="#/" class="header-logo">Huxley<span class="logo-dot">.</span></a>
                    <nav class="nav-menu" id="nav-menu">
                        ${navLinks.map(link => {
                            if (link.dropdown) {
                                return `
                                    <div class="nav-dropdown">
                                        <a href="${link.href}" class="nav-link ${link.active ? 'active' : ''}">${link.label}</a>
                                        <div class="nav-dropdown-menu">
                                            ${link.dropdown.map(item => `<a href="${item.href}" class="nav-dropdown-item">${item.label}</a>`).join('')}
                                        </div>
                                    </div>
                                `;
                            }
                            return `<a href="${link.href}" class="nav-link ${link.active ? 'active' : ''}">${link.label}</a>`;
                        }).join('')}
                    </nav>
                    <div class="header-cta" id="header-cta">
                        <a href="#/contact" class="btn btn-primary btn-sm">Let's Talk</a>
                    </div>
                    <div class="mobile-toggle" id="mobile-toggle" onclick="Components.toggleMobile()">
                        <span></span><span></span><span></span>
                    </div>
                </div>
            </header>
        `;
    },

    toggleMobile() {
        document.getElementById('nav-menu').classList.toggle('mobile-open');
        document.getElementById('mobile-toggle').classList.toggle('active');
        document.body.style.overflow = document.getElementById('nav-menu').classList.contains('mobile-open') ? 'hidden' : '';
    },

    footer() {
        return `
            <footer class="footer">
                <div class="container">
                    <div class="footer-grid">
                        <div class="footer-brand">
                            <a href="#/" class="header-logo">Huxley<span class="logo-dot">.</span></a>
                            <p>We build digital experiences that drive growth, inspire action, and redefine boundaries.</p>
                            <div class="footer-socials">
                                <a href="#" class="footer-social"><i class="fab fa-twitter"></i></a>
                                <a href="#" class="footer-social"><i class="fab fa-linkedin-in"></i></a>
                                <a href="#" class="footer-social"><i class="fab fa-instagram"></i></a>
                                <a href="#" class="footer-social"><i class="fab fa-dribbble"></i></a>
                            </div>
                        </div>
                        <div class="footer-column">
                            <h4>Services</h4>
                            <div class="footer-links">
                                <a href="#/services/web" class="footer-link">Web Development</a>
                                <a href="#/services/design" class="footer-link">UI/UX Design</a>
                                <a href="#/services/marketing" class="footer-link">Digital Marketing</a>
                                <a href="#/services/branding" class="footer-link">Branding</a>
                            </div>
                        </div>
                        <div class="footer-column">
                            <h4>Company</h4>
                            <div class="footer-links">
                                <a href="#/about" class="footer-link">About Us</a>
                                <a href="#/work" class="footer-link">Our Work</a>
                                <a href="#/team" class="footer-link">Team</a>
                                <a href="#/careers" class="footer-link">Careers</a>
                            </div>
                        </div>
                        <div class="footer-column">
                            <h4>Resources</h4>
                            <div class="footer-links">
                                <a href="#/insights" class="footer-link">Insights & Blog</a>
                                <a href="#/pricing" class="footer-link">Pricing</a>
                                <a href="#/faq" class="footer-link">FAQ</a>
                                <a href="#/contact" class="footer-link">Contact</a>
                            </div>
                        </div>
                    </div>
                    <div class="footer-bottom">
                        <p>© 2026 Huxley Agency. All rights reserved.</p>
                        <div style="display: flex; gap: var(--space-4);">
                            <a href="#" class="footer-link">Privacy Policy</a>
                            <a href="#" class="footer-link">Terms of Service</a>
                        </div>
                    </div>
                </div>
            </footer>
        `;
    },

    pageHero(title, subtitle) {
        return `
            <section class="page-hero">
                <div class="hero-bg"></div>
                <div class="container">
                    <h1 class="section-title animate-in">${title}</h1>
                    ${subtitle ? `<p class="section-subtitle animate-in delay-1">${subtitle}</p>` : ''}
                </div>
            </section>
        `;
    },
    
    ctaBanner() {
        return `
            <section class="section">
                <div class="container text-center">
                    <div class="card-glass animate-in" style="padding: var(--space-12);">
                        <h2 class="section-title">Ready to start your <span class="text-gradient">next project?</span></h2>
                        <p class="section-subtitle mb-8">Let's build something extraordinary together.</p>
                        <a href="#/contact" class="btn btn-primary btn-lg">Get in touch <i class="fas fa-arrow-right"></i></a>
                    </div>
                </div>
            </section>
        `;
    }
};
