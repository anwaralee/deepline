import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
    const { t, i18n } = useTranslation();
    const [scrolled, setScrolled] = useState(false);

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
        document.documentElement.setAttribute('dir', lng === 'ar' || lng === 'ur' ? 'rtl' : 'ltr');
    };

    // Ensure direction is set correctly on mount
    useEffect(() => {
        const currentLng = i18n.language || 'ar';
        document.documentElement.setAttribute('dir', currentLng === 'ar' || currentLng === 'ur' ? 'rtl' : 'ltr');
    }, [i18n.language]);

    useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > 50;
            if (isScrolled !== scrolled) {
                setScrolled(isScrolled);
            }
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [scrolled]);

    const languages = [
        { code: 'ar', country: 'sa', label: 'العربية' },
        { code: 'en', country: 'us', label: 'English' },
        { code: 'ur', country: 'pk', label: 'اردو' },
        { code: 'bn', country: 'bd', label: 'বাংলা' },
        { code: 'hi', country: 'in', label: 'हिंदी' }
    ];

    return (
        <header className={`header ${scrolled ? 'scrolled' : 'glass-card'}`}>
            <div className="container">
                <div className="header-content">
                    <a href="#home" className="logo">
                        <img src="/deep-logo.png" alt="Deep Clean Logo" className="logo-image" />
                    </a>

                    <nav className="nav">
                        <a href="#home">{t('nav.home')}</a>
                        <a href="#services">{t('nav.services')}</a>
                        <a href="#packages">{t('nav.packages')}</a>
                        <a href="#contact">{t('nav.contact')}</a>
                    </nav>

                    <div className="language-switcher">
                        {languages.map((lang) => (
                            <button
                                key={lang.code}
                                onClick={() => changeLanguage(lang.code)}
                                className={`lang-btn ${i18n.language === lang.code ? 'active' : ''}`}
                                title={lang.label}
                            >
                                <span className={`fi fi-${lang.country}`}></span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
