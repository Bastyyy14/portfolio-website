import { useEffect } from 'react';
import '@/styles/portfolio.css';
import profileImg from './../assets/profile.png';

export default function App() {
  useEffect(() => {
    // Navigation functionality
    const navButtons = document.querySelectorAll('.nav-btn, .nav-icon-btn');
    const sections = ['hero', 'about', 'tech-stack', 'projects', 'contact'];

    // Scroll to section function
    const scrollToSection = (sectionId: string) => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    };

    // Handle navigation clicks
    navButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        const target = e.currentTarget as HTMLElement;
        const section = target.getAttribute('data-section');
        if (section) {
          scrollToSection(section);
        }
      });
    });

    // Handle scroll detection for active nav
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            // Remove active class from all buttons
            navButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to current section buttons
            document.querySelectorAll(`[data-section="${section}"]`).forEach(btn => {
              btn.classList.add('active');
            });
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    // CTA button handlers
    const exploreBtn = document.querySelector('.explore-btn');
    const getInTouchBtn = document.querySelector('.get-in-touch-btn');

    if (exploreBtn) {
      exploreBtn.addEventListener('click', () => scrollToSection('about'));
    }
    if (getInTouchBtn) {
      getInTouchBtn.addEventListener('click', () => scrollToSection('contact'));
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div>
      {/* Navigation */}
      <nav id="navigation">
        <div className="nav-container">
          <div className="logo">Portfolio</div>
          <div className="nav-links desktop-nav">
            <button className="nav-btn active" data-section="hero">Home</button>
            <button className="nav-btn" data-section="about">About Me</button>
            <button className="nav-btn" data-section="projects">Featured Projects</button>
            <button className="nav-btn" data-section="contact">Contact</button>
          </div>
          <div className="nav-links mobile-nav">
            <button className="nav-icon-btn active" data-section="hero" aria-label="Home">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
              </svg>
            </button>
            <button className="nav-icon-btn" data-section="about" aria-label="About">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </button>
            <button className="nav-icon-btn" data-section="projects" aria-label="Projects">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
              </svg>
            </button>
            <button className="nav-icon-btn" data-section="contact" aria-label="Contact">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="hero-section">
        <div className="bg-blob blob-1"></div>
        <div className="bg-blob blob-2"></div>
        
        <div className="hero-content">
          <div className="profile-picture">
            <img src={profileImg} alt="Profile" />
          </div>
          <h1 className="hero-title">
            Hello, I'm <span className="highlight">John Bazty Cantay</span>
          </h1>
          <p className="hero-subtitle">Creative Developer & Designer</p>
          <button className="cta-button explore-btn">
            Explore My Work
          </button>
        </div>

        <div className="scroll-indicator">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <polyline points="19 12 12 19 5 12"></polyline>
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="container">
          <h2 className="section-title">About <span className="highlight">Me</span></h2>
          <p className="about-text">
            Hello! I’m John Bazty Cantay, a motivated student who is passionate about web development and technology. I focus on creating clean, functional, and visually appealing websites while constantly learning new tools and frameworks. Through my projects, I aim to improve my skills and deliver practical solutions that make a positive impact.
          </p>

          <div className="cta-box">
            <h3>Let's Work Together</h3>
            <p>
              I'm always open to new opportunities and collaborations. 
              Whether you have a project in mind or just want to chat, feel free to reach out!
            </p>
            <button className="cta-button-secondary get-in-touch-btn">Get In Touch</button>
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section id="tech-stack" className="tech-stack-section">
        <div className="container">
          <h2 className="section-title">Tech <span className="highlight">Stack</span></h2>
          <p className="section-subtitle">
            Technologies and tools I work with
          </p>

          <div className="tech-grid">
            <div className="tech-category">
              <h3>Frontend</h3>
              <div className="tech-tags">
                <span className="tag">React</span>
                <span className="tag">TypeScript</span>
                <span className="tag">Tailwind CSS</span>
                <span className="tag">Next.js</span>
                <span className="tag">HTML5</span>
                <span className="tag">CSS3</span>
              </div>
            </div>

            <div className="tech-category">
              <h3>Backend</h3>
              <div className="tech-tags">
                <span className="tag">Node.js</span>
                <span className="tag">Express</span>
                <span className="tag">MongoDB</span>
                <span className="tag">PostgreSQL</span>
                <span className="tag">Firebase</span>
                <span className="tag">REST API</span>
              </div>
            </div>

            <div className="tech-category">
              <h3>Tools & Others</h3>
              <div className="tech-tags">
                <span className="tag">Git</span>
                <span className="tag">GitHub</span>
                <span className="tag">VS Code</span>
                <span className="tag">Figma</span>
                <span className="tag">Docker</span>
                <span className="tag">Webpack</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects-section">
        <div className="container">
          <h2 className="section-title">Featured <span className="highlight">Projects</span></h2>
          <p className="section-subtitle">
            A collection of my recent work showcasing my skills in development and design.
          </p>

          <div className="empty-state">
            <div className="empty-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
              </svg>
            </div>
            <h3>No Projects Yet</h3>
            <p>
              I'm currently working on some exciting projects. Check back soon to see what I've been building!
            </p>
          </div>
        </div>
      </section>

      {/* Footer / Contact Section */}
      <footer id="contact" className="footer-section">
        <div className="container">
          <h2 className="footer-title">Let's Connect</h2>
          <p className="footer-text">
            Find me on these platforms. I'd love to hear from you!
          </p>

          <div className="social-links">
            <a href="https://github.com/Bastyyy14" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
              </svg>
            </a>
            <a href="https://www.facebook.com/basty.861466" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Facebook">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
            <a href="https://instagram.com/yourusername" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
          </div>

          <div className="footer-bottom">
            <p className="footer-credit">
              Made with 
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" style={{display: 'inline', verticalAlign: 'middle', margin: '0 4px'}}>
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
              by John Bazty Cantay
            </p>
            <p className="footer-copyright">© 2026 All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
