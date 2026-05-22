const Pages = {
    // 1. HOME
    home() {
        return `
            <section class="hero-home">
                <div class="hero-bg"></div>
                <div class="container">
                    <div class="hero-home-content animate-in">
                        <div class="hero-badge">Award Winning Agency</div>
                        <h1 class="hero-home-title">We craft <span class="text-gradient">digital</span> experiences that define the future.</h1>
                        <p class="hero-home-subtitle">Huxley is a creative digital agency building brands, products, and campaigns for the modern world.</p>
                        <div class="hero-actions">
                            <a href="#/work" class="btn btn-primary btn-lg">View Our Work</a>
                            <a href="#/contact" class="btn btn-secondary btn-lg">Start a Project</a>
                        </div>
                    </div>
                </div>
            </section>

            <section class="section bg-dark">
                <div class="container text-center">
                    <p class="section-label">Trusted By</p>
                    <div style="display: flex; gap: var(--space-8); justify-content: center; opacity: 0.5; flex-wrap: wrap; margin-top: var(--space-6);">
                        <h2 style="font-size: 2rem;">Acme Corp</h2>
                        <h2 style="font-size: 2rem;">Globex</h2>
                        <h2 style="font-size: 2rem;">Soylent</h2>
                        <h2 style="font-size: 2rem;">Initech</h2>
                        <h2 style="font-size: 2rem;">Umbrella</h2>
                    </div>
                </div>
            </section>

            <section class="section">
                <div class="container">
                    <div class="text-center mb-12">
                        <span class="section-label">Our Expertise</span>
                        <h2 class="section-title">What we <span class="text-gradient">do</span></h2>
                    </div>
                    <div class="services-grid">
                        <div class="service-card animate-in delay-1">
                            <div class="service-icon"><i class="fas fa-code"></i></div>
                            <h3>Web Development</h3>
                            <p>High-performance websites and web applications built with modern tech stacks.</p>
                            <a href="#/services/web" class="service-link">Learn More <i class="fas fa-arrow-right"></i></a>
                        </div>
                        <div class="service-card animate-in delay-2">
                            <div class="service-icon"><i class="fas fa-pen-nib"></i></div>
                            <h3>UI/UX Design</h3>
                            <p>User-centric design that engages, converts, and builds brand loyalty.</p>
                            <a href="#/services/design" class="service-link">Learn More <i class="fas fa-arrow-right"></i></a>
                        </div>
                        <div class="service-card animate-in delay-3">
                            <div class="service-icon"><i class="fas fa-bullhorn"></i></div>
                            <h3>Digital Marketing</h3>
                            <p>Data-driven campaigns that scale your audience and maximize ROI.</p>
                            <a href="#/services/marketing" class="service-link">Learn More <i class="fas fa-arrow-right"></i></a>
                        </div>
                        <div class="service-card animate-in delay-4">
                            <div class="service-icon"><i class="fas fa-fingerprint"></i></div>
                            <h3>Branding</h3>
                            <p>Memorable brand identities that stand out in crowded markets.</p>
                            <a href="#/services/branding" class="service-link">Learn More <i class="fas fa-arrow-right"></i></a>
                        </div>
                    </div>
                </div>
            </section>

            <section class="section" style="background: rgba(255,255,255,0.01);">
                <div class="container">
                    <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: var(--space-8);">
                        <div>
                            <span class="section-label">Selected Work</span>
                            <h2 class="section-title">Recent <span class="text-gradient">Projects</span></h2>
                        </div>
                        <a href="#/work" class="btn btn-secondary">View All Work</a>
                    </div>
                    <div class="work-grid">
                        <a href="#/work/case-study-1" class="work-card animate-in">
                            <div style="width: 100%; height: 100%; background: linear-gradient(45deg, #1e1b4b, #312e81); position: absolute;"></div>
                            <div class="work-content">
                                <div class="work-category">Web Development</div>
                                <div class="work-title">Nexus FinTech Platform</div>
                            </div>
                        </a>
                        <a href="#/work/case-study-2" class="work-card animate-in delay-1">
                            <div style="width: 100%; height: 100%; background: linear-gradient(45deg, #064e3b, #065f46); position: absolute;"></div>
                            <div class="work-content">
                                <div class="work-category">Branding & UI/UX</div>
                                <div class="work-title">EcoLife App Redesign</div>
                            </div>
                        </a>
                    </div>
                </div>
            </section>
            
            ${Components.ctaBanner()}
        `;
    },

    // 2. ABOUT US
    about() {
        return `
            ${Components.pageHero('About <span class="text-gradient">Huxley</span>', 'We are a collective of designers, engineers, and strategists.')}
            
            <section class="section">
                <div class="container">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-12); align-items: center;">
                        <div class="animate-in">
                            <h2 class="section-title">Driven by <span class="text-gradient">curiosity</span> and innovation.</h2>
                            <p class="mb-4 text-secondary">Founded in 2018, Huxley was born out of a desire to bridge the gap between creative design and robust engineering.</p>
                            <p class="mb-6 text-secondary">We believe that the best digital products are created when diverse minds collaborate. Our team is a mix of artists, logic-thinkers, and data nerds, all united by a passion for building things that matter.</p>
                            <div class="stats-grid" style="grid-template-columns: 1fr 1fr; text-align: left;">
                                <div>
                                    <div class="stat-val" data-counter data-target="150" data-suffix="+">0+</div>
                                    <div class="stat-label">Projects Shipped</div>
                                </div>
                                <div>
                                    <div class="stat-val" data-counter data-target="25" data-suffix="">0</div>
                                    <div class="stat-label">Global Awards</div>
                                </div>
                            </div>
                        </div>
                        <div class="animate-in delay-1">
                            <div style="width: 100%; aspect-ratio: 4/5; background: var(--bg-card); border-radius: var(--radius-xl); border: 1px solid var(--border-color); display: flex; align-items: center; justify-content: center; font-size: 5rem;">🚀</div>
                        </div>
                    </div>
                </div>
            </section>

            <section class="section" style="background: var(--bg-dark);">
                <div class="container">
                    <div class="text-center mb-12">
                        <h2 class="section-title">Our <span class="text-gradient">Values</span></h2>
                    </div>
                    <div class="services-grid">
                        <div class="service-card animate-in">
                            <h3><span style="color: var(--primary);">01.</span> Quality First</h3>
                            <p>We don't ship until we are proud of it. Excellence is our baseline.</p>
                        </div>
                        <div class="service-card animate-in delay-1">
                            <h3><span style="color: var(--primary);">02.</span> Transparency</h3>
                            <p>No hidden fees, no jargon. We communicate openly and honestly.</p>
                        </div>
                        <div class="service-card animate-in delay-2">
                            <h3><span style="color: var(--primary);">03.</span> Innovation</h3>
                            <p>We stay ahead of the curve, constantly exploring new technologies.</p>
                        </div>
                    </div>
                </div>
            </section>
        `;
    },

    // 3. SERVICES
    services() {
        return `
            ${Components.pageHero('Our <span class="text-gradient">Capabilities</span>', 'Everything you need to succeed in the digital world.')}
            
            <section class="section">
                <div class="container">
                    <div class="services-grid">
                        <div class="service-card animate-in">
                            <div class="service-icon"><i class="fas fa-code"></i></div>
                            <h3>Web Development</h3>
                            <p>Custom websites, web apps, e-commerce, and headless CMS architecture.</p>
                            <a href="#/services/web" class="service-link">View Details <i class="fas fa-arrow-right"></i></a>
                        </div>
                        <div class="service-card animate-in delay-1">
                            <div class="service-icon"><i class="fas fa-pen-nib"></i></div>
                            <h3>UI/UX Design</h3>
                            <p>Wireframing, prototyping, user testing, and high-fidelity interface design.</p>
                            <a href="#/services/design" class="service-link">View Details <i class="fas fa-arrow-right"></i></a>
                        </div>
                        <div class="service-card animate-in delay-2">
                            <div class="service-icon"><i class="fas fa-bullhorn"></i></div>
                            <h3>Digital Marketing</h3>
                            <p>SEO, PPC, social media management, and content strategy.</p>
                            <a href="#/services/marketing" class="service-link">View Details <i class="fas fa-arrow-right"></i></a>
                        </div>
                        <div class="service-card animate-in delay-3">
                            <div class="service-icon"><i class="fas fa-fingerprint"></i></div>
                            <h3>Branding</h3>
                            <p>Logo design, brand guidelines, messaging, and identity systems.</p>
                            <a href="#/services/branding" class="service-link">View Details <i class="fas fa-arrow-right"></i></a>
                        </div>
                    </div>
                </div>
            </section>
        `;
    },

    // 4. SERVICE WEB
    serviceWeb() {
        return `
            ${Components.pageHero('<span class="text-gradient">Web Development</span>', 'Fast, secure, and scalable web solutions.')}
            <section class="section">
                <div class="container container-narrow">
                    <h2 class="mb-6">Building the foundation of your digital presence.</h2>
                    <p class="mb-4 text-secondary">We build websites that are not just beautiful, but incredibly fast, accessible, and optimized for search engines.</p>
                    <ul class="mb-8" style="list-style: disc; margin-left: var(--space-4); color: var(--text-secondary);">
                        <li class="mb-2">Frontend frameworks (React, Vue, Next.js)</li>
                        <li class="mb-2">Backend & API development (Node.js, Python, Go)</li>
                        <li class="mb-2">Headless CMS integration (Sanity, Strapi, Contentful)</li>
                        <li class="mb-2">E-commerce solutions (Shopify, Custom)</li>
                    </ul>
                    <a href="#/contact" class="btn btn-primary">Start your web project</a>
                </div>
            </section>
        `;
    },

    // 5. SERVICE DESIGN
    serviceDesign() {
        return `
            ${Components.pageHero('<span class="text-gradient">UI/UX Design</span>', 'Interfaces that users love to interact with.')}
            <section class="section">
                <div class="container container-narrow">
                    <h2 class="mb-6">Design is how it works.</h2>
                    <p class="mb-4 text-secondary">We apply design thinking to solve complex problems, creating intuitive interfaces that delight users and drive conversions.</p>
                    <ul class="mb-8" style="list-style: disc; margin-left: var(--space-4); color: var(--text-secondary);">
                        <li class="mb-2">User Research & Personas</li>
                        <li class="mb-2">Wireframing & Prototyping (Figma)</li>
                        <li class="mb-2">Usability Testing</li>
                        <li class="mb-2">Design Systems</li>
                    </ul>
                    <a href="#/contact" class="btn btn-primary">Start your design project</a>
                </div>
            </section>
        `;
    },

    // 6. SERVICE MARKETING
    serviceMarketing() {
        return `
            ${Components.pageHero('<span class="text-gradient">Digital Marketing</span>', 'Grow your audience and scale your revenue.')}
            <section class="section">
                <div class="container container-narrow">
                    <h2 class="mb-6">Data-driven growth strategies.</h2>
                    <p class="mb-4 text-secondary">We don't just drive traffic; we drive the right traffic. Our campaigns are built on analytics, testing, and continuous optimization.</p>
                    <ul class="mb-8" style="list-style: disc; margin-left: var(--space-4); color: var(--text-secondary);">
                        <li class="mb-2">Search Engine Optimization (SEO)</li>
                        <li class="mb-2">Pay-Per-Click Advertising (Google, Meta)</li>
                        <li class="mb-2">Conversion Rate Optimization (CRO)</li>
                        <li class="mb-2">Content Marketing</li>
                    </ul>
                    <a href="#/contact" class="btn btn-primary">Start growing today</a>
                </div>
            </section>
        `;
    },

    // 7. SERVICE BRANDING
    serviceBranding() {
        return `
            ${Components.pageHero('<span class="text-gradient">Branding</span>', 'Defining who you are and why you matter.')}
            <section class="section">
                <div class="container container-narrow">
                    <h2 class="mb-6">Brands that leave a mark.</h2>
                    <p class="mb-4 text-secondary">Your brand is more than a logo; it's a promise to your customers. We help you define, design, and deliver that promise.</p>
                    <ul class="mb-8" style="list-style: disc; margin-left: var(--space-4); color: var(--text-secondary);">
                        <li class="mb-2">Brand Strategy & Positioning</li>
                        <li class="mb-2">Logo & Visual Identity</li>
                        <li class="mb-2">Voice & Tone Development</li>
                        <li class="mb-2">Brand Guidelines</li>
                    </ul>
                    <a href="#/contact" class="btn btn-primary">Build your brand</a>
                </div>
            </section>
        `;
    },

    // 8. WORK
    work() {
        return `
            ${Components.pageHero('Our <span class="text-gradient">Work</span>', 'A selection of our latest and greatest projects.')}
            <section class="section">
                <div class="container">
                    <div class="work-grid">
                        <a href="#/work/case-study-1" class="work-card animate-in">
                            <div style="width: 100%; height: 100%; background: linear-gradient(45deg, #1e1b4b, #312e81); position: absolute;"></div>
                            <div class="work-content">
                                <div class="work-category">Web Development</div>
                                <div class="work-title">Nexus FinTech Platform</div>
                            </div>
                        </a>
                        <a href="#/work/case-study-2" class="work-card animate-in delay-1">
                            <div style="width: 100%; height: 100%; background: linear-gradient(45deg, #064e3b, #065f46); position: absolute;"></div>
                            <div class="work-content">
                                <div class="work-category">Branding & UI/UX</div>
                                <div class="work-title">EcoLife App Redesign</div>
                            </div>
                        </a>
                        <a href="#/contact" class="work-card animate-in">
                            <div style="width: 100%; height: 100%; background: linear-gradient(45deg, #4c1d95, #7c3aed); position: absolute;"></div>
                            <div class="work-content">
                                <div class="work-category">E-Commerce</div>
                                <div class="work-title">Velocity Streetwear</div>
                            </div>
                        </a>
                        <a href="#/contact" class="work-card animate-in delay-1">
                            <div style="width: 100%; height: 100%; background: linear-gradient(45deg, #831843, #be185d); position: absolute;"></div>
                            <div class="work-content">
                                <div class="work-category">Marketing</div>
                                <div class="work-title">Aura Beauty Launch</div>
                            </div>
                        </a>
                    </div>
                </div>
            </section>
        `;
    },

    // 9. CASE STUDY 1
    caseStudy1() {
        return `
            ${Components.pageHero('Nexus <span class="text-gradient">FinTech</span>', 'Revolutionizing personal finance dashboards.')}
            <section class="section pt-0">
                <div class="container container-narrow">
                    <div class="case-study-meta animate-in">
                        <div class="meta-item">
                            <label>Client</label>
                            <span>Nexus Inc.</span>
                        </div>
                        <div class="meta-item">
                            <label>Services</label>
                            <span>UI/UX, Frontend Dev</span>
                        </div>
                        <div class="meta-item">
                            <label>Timeline</label>
                            <span>4 Months</span>
                        </div>
                    </div>
                    <div class="case-content animate-in delay-1">
                        <h3>The Challenge</h3>
                        <p>Nexus wanted to simplify complex financial data for everyday users. Their legacy dashboard was cluttered and slow.</p>
                        <h3>Our Approach</h3>
                        <p>We redesigned the entire experience from the ground up, prioritizing key metrics. We built the frontend in React to ensure lightning-fast interactions and seamless data streaming.</p>
                        <h3>The Results</h3>
                        <ul style="list-style: none; display: flex; gap: var(--space-8); margin-top: var(--space-6);">
                            <li><strong style="font-size: 2rem; color: var(--primary);">+45%</strong><br>User Retention</li>
                            <li><strong style="font-size: 2rem; color: var(--primary);">2x</strong><br>Faster Load Times</li>
                        </ul>
                    </div>
                </div>
            </section>
            ${Components.ctaBanner()}
        `;
    },

    // 10. CASE STUDY 2
    caseStudy2() {
        return `
            ${Components.pageHero('EcoLife <span class="text-gradient">App</span>', 'A fresh brand for sustainable living.')}
            <section class="section pt-0">
                <div class="container container-narrow">
                    <div class="case-study-meta animate-in">
                        <div class="meta-item">
                            <label>Client</label>
                            <span>EcoLife</span>
                        </div>
                        <div class="meta-item">
                            <label>Services</label>
                            <span>Branding, UI/UX</span>
                        </div>
                        <div class="meta-item">
                            <label>Timeline</label>
                            <span>2 Months</span>
                        </div>
                    </div>
                    <div class="case-content animate-in delay-1">
                        <h3>The Challenge</h3>
                        <p>EcoLife needed a brand identity that felt modern and trustworthy, moving away from cliché "green" tropes.</p>
                        <h3>Our Approach</h3>
                        <p>We developed a vibrant palette and a clean, minimalist UI system that made tracking sustainability goals feel like a game rather than a chore.</p>
                        <h3>The Results</h3>
                        <ul style="list-style: none; display: flex; gap: var(--space-8); margin-top: var(--space-6);">
                            <li><strong style="font-size: 2rem; color: var(--primary);">10k+</strong><br>Downloads in Week 1</li>
                            <li><strong style="font-size: 2rem; color: var(--primary);">4.9</strong><br>App Store Rating</li>
                        </ul>
                    </div>
                </div>
            </section>
            ${Components.ctaBanner()}
        `;
    },

    // 11. TEAM
    team() {
        return `
            ${Components.pageHero('Meet the <span class="text-gradient">Team</span>', 'The minds behind the magic.')}
            <section class="section">
                <div class="container">
                    <div class="team-grid">
                        <div class="team-card animate-in">
                            <div class="team-photo">🧔🏻‍♂️</div>
                            <div class="team-name">Marcus Huxley</div>
                            <div class="team-role">Founder & CEO</div>
                        </div>
                        <div class="team-card animate-in delay-1">
                            <div class="team-photo">👩🏼‍🦰</div>
                            <div class="team-name">Sarah Chen</div>
                            <div class="team-role">Head of Design</div>
                        </div>
                        <div class="team-card animate-in delay-2">
                            <div class="team-photo">👨🏽‍💻</div>
                            <div class="team-name">David Rodriguez</div>
                            <div class="team-role">Lead Engineer</div>
                        </div>
                        <div class="team-card animate-in delay-3">
                            <div class="team-photo">👱🏼‍♀️</div>
                            <div class="team-name">Emma Watson</div>
                            <div class="team-role">Marketing Director</div>
                        </div>
                        <div class="team-card animate-in">
                            <div class="team-photo">🧑🏿‍🦱</div>
                            <div class="team-name">James Okafor</div>
                            <div class="team-role">UX Researcher</div>
                        </div>
                        <div class="team-card animate-in delay-1">
                            <div class="team-photo">👩🏻‍🦳</div>
                            <div class="team-name">Lily Davis</div>
                            <div class="team-role">Art Director</div>
                        </div>
                    </div>
                </div>
            </section>
        `;
    },

    // 12. INSIGHTS
    insights() {
        return `
            ${Components.pageHero('<span class="text-gradient">Insights</span>', 'Thoughts, news, and industry trends.')}
            <section class="section">
                <div class="container container-narrow">
                    <div style="display: flex; flex-direction: column; gap: var(--space-8);">
                        <a href="#/" class="card-glass animate-in" style="display: block;">
                            <div style="color: var(--primary); font-size: var(--font-size-sm); margin-bottom: var(--space-2);">Design • Oct 12, 2026</div>
                            <h3 style="font-size: var(--font-size-2xl); margin-bottom: var(--space-2);">The Future of Web Design in a AI World</h3>
                            <p style="color: var(--text-secondary);">How artificial intelligence is changing the way we approach interface design and user experience.</p>
                        </a>
                        <a href="#/" class="card-glass animate-in delay-1" style="display: block;">
                            <div style="color: var(--primary); font-size: var(--font-size-sm); margin-bottom: var(--space-2);">Development • Sep 28, 2026</div>
                            <h3 style="font-size: var(--font-size-2xl); margin-bottom: var(--space-2);">Why We Chose Next.js for Enterprise Apps</h3>
                            <p style="color: var(--text-secondary);">A deep dive into our tech stack and why Server-Side Rendering is crucial for scale.</p>
                        </a>
                        <a href="#/" class="card-glass animate-in delay-2" style="display: block;">
                            <div style="color: var(--primary); font-size: var(--font-size-sm); margin-bottom: var(--space-2);">Marketing • Sep 05, 2026</div>
                            <h3 style="font-size: var(--font-size-2xl); margin-bottom: var(--space-2);">Stop Tracking Page Views, Start Tracking Intent</h3>
                            <p style="color: var(--text-secondary);">Rethinking analytics in a privacy-first web environment.</p>
                        </a>
                    </div>
                </div>
            </section>
        `;
    },

    // 13. CAREERS
    careers() {
        return `
            ${Components.pageHero('Join <span class="text-gradient">Huxley</span>', 'Build the future with us.')}
            <section class="section">
                <div class="container container-narrow">
                    <h2 class="mb-8">Open Positions</h2>
                    <div style="display: flex; flex-direction: column; gap: var(--space-4);">
                        <div class="card-glass animate-in" style="display: flex; justify-content: space-between; align-items: center;">
                            <div>
                                <h3 style="font-size: var(--font-size-xl);">Senior Frontend Engineer</h3>
                                <div style="color: var(--text-secondary); font-size: var(--font-size-sm);">Remote • Full-Time</div>
                            </div>
                            <a href="#/contact" class="btn btn-secondary btn-sm">Apply</a>
                        </div>
                        <div class="card-glass animate-in delay-1" style="display: flex; justify-content: space-between; align-items: center;">
                            <div>
                                <h3 style="font-size: var(--font-size-xl);">Product Designer (UX)</h3>
                                <div style="color: var(--text-secondary); font-size: var(--font-size-sm);">New York • Hybrid</div>
                            </div>
                            <a href="#/contact" class="btn btn-secondary btn-sm">Apply</a>
                        </div>
                    </div>
                    
                    <h2 class="mt-12 mb-6">Perks & Benefits</h2>
                    <ul style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-4); color: var(--text-secondary);">
                        <li><i class="fas fa-check" style="color: var(--primary); margin-right: 8px;"></i> Fully Remote Options</li>
                        <li><i class="fas fa-check" style="color: var(--primary); margin-right: 8px;"></i> Unlimited PTO</li>
                        <li><i class="fas fa-check" style="color: var(--primary); margin-right: 8px;"></i> Health & Dental</li>
                        <li><i class="fas fa-check" style="color: var(--primary); margin-right: 8px;"></i> Learning Budget</li>
                    </ul>
                </div>
            </section>
        `;
    },

    // 14. PRICING
    pricing() {
        return `
            ${Components.pageHero('<span class="text-gradient">Pricing</span>', 'Transparent pricing for agencies and startups.')}
            <section class="section">
                <div class="container">
                    <div class="pricing-grid">
                        <div class="pricing-card animate-in">
                            <div class="pricing-name">Launch</div>
                            <div class="pricing-price">$5,000 <span>/project</span></div>
                            <ul class="pricing-features">
                                <li><i class="fas fa-check"></i> Custom 5-page Website</li>
                                <li><i class="fas fa-check"></i> Basic SEO Setup</li>
                                <li><i class="fas fa-check"></i> Mobile Responsive</li>
                                <li><i class="fas fa-check"></i> 2 Revision Rounds</li>
                            </ul>
                            <a href="#/contact" class="btn btn-secondary" style="width: 100%;">Select Launch</a>
                        </div>
                        <div class="pricing-card popular animate-in delay-1">
                            <div style="position: absolute; top: -12px; right: 24px; background: var(--gradient-primary); padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: bold;">POPULAR</div>
                            <div class="pricing-name">Growth</div>
                            <div class="pricing-price">$12,000 <span>/project</span></div>
                            <ul class="pricing-features">
                                <li><i class="fas fa-check"></i> Custom Web Application</li>
                                <li><i class="fas fa-check"></i> Advanced Animations</li>
                                <li><i class="fas fa-check"></i> CMS Integration</li>
                                <li><i class="fas fa-check"></i> Priority Support</li>
                            </ul>
                            <a href="#/contact" class="btn btn-primary" style="width: 100%;">Select Growth</a>
                        </div>
                        <div class="pricing-card animate-in delay-2">
                            <div class="pricing-name">Enterprise</div>
                            <div class="pricing-price">Custom</div>
                            <ul class="pricing-features">
                                <li><i class="fas fa-check"></i> Full Product Design & Dev</li>
                                <li><i class="fas fa-check"></i> Complex Integrations</li>
                                <li><i class="fas fa-check"></i> Dedicated Team</li>
                                <li><i class="fas fa-check"></i> SLA & 24/7 Support</li>
                            </ul>
                            <a href="#/contact" class="btn btn-secondary" style="width: 100%;">Contact Us</a>
                        </div>
                    </div>
                </div>
            </section>
        `;
    },

    // 15. FAQ
    faq() {
        return `
            ${Components.pageHero('<span class="text-gradient">FAQ</span>', 'Common questions about working with us.')}
            <section class="section">
                <div class="container container-narrow">
                    <div style="display: flex; flex-direction: column; gap: var(--space-4);">
                        <div class="card-glass animate-in">
                            <h3 style="margin-bottom: var(--space-2);">How long does a typical project take?</h3>
                            <p style="color: var(--text-secondary);">A standard website takes 4-6 weeks from discovery to launch. Complex web applications can take 3-6 months.</p>
                        </div>
                        <div class="card-glass animate-in delay-1">
                            <h3 style="margin-bottom: var(--space-2);">What is your process?</h3>
                            <p style="color: var(--text-secondary);">We follow a 4-step process: Discovery, Strategy & Design, Development, and Launch & Scale. You are involved at every milestone.</p>
                        </div>
                        <div class="card-glass animate-in delay-2">
                            <h3 style="margin-bottom: var(--space-2);">Do you provide ongoing support?</h3>
                            <p style="color: var(--text-secondary);">Yes, we offer retainer packages for maintenance, updates, and continuous marketing optimization.</p>
                        </div>
                    </div>
                </div>
            </section>
        `;
    },

    // 16. CONTACT
    contact() {
        return `
            ${Components.pageHero('Get in <span class="text-gradient">Touch</span>', 'Tell us about your project.')}
            <section class="section">
                <div class="container container-narrow">
                    <div class="contact-grid">
                        <div class="animate-in">
                            <h3 class="mb-6" style="font-size: var(--font-size-2xl);">Contact Info</h3>
                            <div class="contact-info-item">
                                <h4>New York Office</h4>
                                <p>100 Broadway, NY 10005</p>
                            </div>
                            <div class="contact-info-item">
                                <h4>Email Us</h4>
                                <p><a href="mailto:hello@huxley.agency">hello@huxley.agency</a></p>
                            </div>
                            <div class="contact-info-item">
                                <h4>Call Us</h4>
                                <p><a href="tel:+15550198273">+1 (555) 019-8273</a></p>
                            </div>
                        </div>
                        <div class="animate-in delay-1">
                            <form class="card-glass" onsubmit="event.preventDefault(); alert('Message sent successfully!');">
                                <div class="form-group">
                                    <label class="form-label">Name</label>
                                    <input type="text" class="form-input" required>
                                </div>
                                <div class="form-group">
                                    <label class="form-label">Email</label>
                                    <input type="email" class="form-input" required>
                                </div>
                                <div class="form-group">
                                    <label class="form-label">Project Details</label>
                                    <textarea class="form-textarea" required></textarea>
                                </div>
                                <button type="submit" class="btn btn-primary" style="width: 100%;">Send Message</button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }
};
