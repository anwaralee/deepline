import { useTranslation } from 'react-i18next';
import { formatNumber } from '../i18n';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    const { t, i18n } = useTranslation();

    return (
        <footer className="footer bg-dark">
            <div className="container">
                <div className="footer-top">
                    <div className="footer-brand">
                        <img src="/deep-logo-white.png" alt="Deep Line Logo" className="footer-logo" />
                        <p className="footer-tagline">{t('footer.tagline')}</p>
                    </div>

                    <div className="footer-links-grid">
                        <div className="footer-column">
                            <h4 className="footer-heading">{t('footer.quickLinks')}</h4>
                            <nav className="footer-nav">
                                <a href="#home">{t('nav.home')}</a>
                                <a href="#services">{t('nav.services')}</a>
                                <a href="#packages">{t('nav.packages')}</a>
                                <a href="#contact">{t('nav.contact')}</a>
                            </nav>
                        </div>

                        <div className="footer-column">
                            <h4 className="footer-heading">{t('contact.info')}</h4>
                            <div className="footer-contact">
                                <p className="contact-item">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
                                    <span>info@deep-line.org</span>
                                </p>
                                <p className="contact-item">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                                    <span className="ltr-text">{formatNumber('+977 59599 8813', i18n.language)}</span>
                                </p>
                                <p className="contact-item">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
                                    <span>{t('contact.addressText')}</span>
                                </p>
                            </div>
                        </div>

                        <div className="footer-column">
                            <h4 className="footer-heading">{t('footer.followUs')}</h4>
                            <div className="social-links">
                                <a href="#" aria-label="Facebook" className="social-btn">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
                                </a>
                                <a href="#" aria-label="Instagram" className="social-btn">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
                                </a>
                                <a href="#" aria-label="Twitter" className="social-btn">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /></svg>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2026 Deep Line United Company. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
