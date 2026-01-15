import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import ServiceCard from '../components/ServiceCard';
import PackageCard from '../components/PackageCard';
import { formatNumber } from '../i18n';
import heroBg from '../assets/hero-bg.png';
import './Home.css';

import imgCarWash from '../assets/services/car-wash.png';
import imgPolishing from '../assets/services/polishing.png';
import imgInterior from '../assets/services/interior.png';
import imgCeramic from '../assets/services/ceramic.png';
import imgUndercarriage from '../assets/services/undercarriage.png';
import imgPaint from '../assets/services/paint.png';

import imgPkgBasic from '../assets/packages/basic.png';
import imgPkgPremium from '../assets/packages/premium.png';
import imgPkgYearly from '../assets/packages/yearly.png';

const Home = () => {
    const { t, i18n } = useTranslation();
    const [activePkg, setActivePkg] = useState(0); // 0: Basic, 1: Standard, 2: Deep, 3: Premium
    const carouselRef = useRef(null);
    const scrollInterval = useRef(null);

    const packageImages = [imgPkgBasic, imgPkgBasic, imgPkgPremium, imgPkgYearly];
    const packageKeys = ['basic', 'standard', 'deep', 'yearly'];

    const startAutoScroll = () => {
        stopAutoScroll();
        scrollInterval.current = setInterval(() => {
            if (carouselRef.current) {
                const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
                const cardWidth = 300;
                if (scrollLeft + clientWidth >= scrollWidth - 10) {
                    carouselRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                } else {
                    carouselRef.current.scrollBy({ left: cardWidth, behavior: 'smooth' });
                }
            }
        }, 3500);
    };

    const stopAutoScroll = () => {
        if (scrollInterval.current) {
            clearInterval(scrollInterval.current);
        }
    };

    useEffect(() => {
        startAutoScroll();
        return () => stopAutoScroll();
    }, []);

    const phoneNumber = "+977 59599 8813";

    return (
        <div className="home" id="home">
            {/* Hero Section */}
            <section className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
                <div className="hero-overlay"></div>
                <div className="container">
                    <div className="hero-content fade-in-up">
                        <h1 className="text-gradient">{t('hero.title')}</h1>
                        <p className="hero-subtitle">{t('hero.subtitle')}</p>
                        <p className="hero-description">{t('hero.description')}</p>
                        <div className="hero-buttons">
                            <a href="#packages" className="btn btn-gold">{t('hero.cta')}</a>
                            <a href="#services" className="btn btn-outline">{t('hero.learnMore')}</a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Services Section */}
            <section className="section services-section" id="services">
                <div className="container">
                    <h2 className="text-center">{t('services.title')}</h2>
                    <p className="text-center mb-3">{t('services.subtitle')}</p>

                    <div className="service-carousel-container">
                        <div
                            className="service-carousel"
                            ref={carouselRef}
                            onMouseEnter={stopAutoScroll}
                            onMouseLeave={startAutoScroll}
                            onTouchStart={stopAutoScroll}
                            onTouchEnd={startAutoScroll}
                        >
                            <ServiceCard
                                image={imgCarWash}
                                icon="🚗"
                                title={t('services.carWash.title')}
                                description={t('services.carWash.description')}
                            />
                            <ServiceCard
                                image={imgPolishing}
                                icon="✨"
                                title={t('services.waxing.title')}
                                description={t('services.waxing.description')}
                            />
                            <ServiceCard
                                image={imgInterior}
                                icon="💎"
                                title={t('services.deepInterior.title')}
                                description={t('services.deepInterior.description')}
                            />
                            <ServiceCard
                                image={imgUndercarriage}
                                icon="🔧"
                                title="Undercarriage Wash"
                                description="Deep cleaning for the bottom of your vehicle to remove salt and grime."
                            />
                            <ServiceCard
                                image={imgPaint}
                                icon="🎨"
                                title="Paint Application"
                                description="Professional painting services to restore or customize your vehicle's look."
                            />
                            <ServiceCard
                                image={imgCeramic}
                                icon="🛡️"
                                title="Ceramic Coating"
                                description="Ultimate protection for your vehicle."
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Packages Section */}
            <section className="section bg-white" id="packages">
                <div className="container">
                    <div className="packages-interactive-grid">
                        <div className="packages-tabs-side">
                            <PackageCard
                                name={t('packages.basic.name')}
                                price={t('packages.basic.price')}
                                currency={t('packages.currency')}
                                features={t('packages.basic.features', { returnObjects: true })}
                                isActive={activePkg === 0}
                                onClick={() => setActivePkg(0)}
                            />
                            <PackageCard
                                name={t('packages.standard.name')}
                                price={t('packages.standard.price')}
                                currency={t('packages.currency')}
                                features={t('packages.standard.features', { returnObjects: true })}
                                isActive={activePkg === 1}
                                onClick={() => setActivePkg(1)}
                            />
                            <PackageCard
                                name={t('packages.deep.name')}
                                price={t('packages.deep.price')}
                                currency={t('packages.currency')}
                                features={t('packages.deep.features', { returnObjects: true })}
                                isActive={activePkg === 2}
                                onClick={() => setActivePkg(2)}
                            />
                            <PackageCard
                                name={t('packages.yearly.name')}
                                price={t('packages.yearly.price')}
                                currency={t('packages.currency')}
                                period={t('packages.perYear')}
                                features={t('packages.yearly.features', { returnObjects: true })}
                                isActive={activePkg === 3}
                                onClick={() => setActivePkg(3)}
                            />
                        </div>

                        <div className="packages-preview-side">
                            <div className="pkg-preview-card">
                                <div className="pkg-preview-img-wrap">
                                    <img src={packageImages[activePkg]} alt="Package Preview" className="pkg-preview-img" />
                                    <div className="pkg-promo-badge">
                                        <span className="promo-value">{formatNumber(30, i18n.language)}%</span>
                                        <span className="promo-text">DISCOUNT</span>
                                    </div>
                                    <div className="pkg-preview-title">
                                        {t('packages.' + packageKeys[activePkg] + '.name').toUpperCase()}
                                    </div>
                                </div>
                                <div className="pkg-preview-footer">
                                    <div className="pkg-footer-info">
                                        <p className="pkg-footer-label">CALL US FOR FIND OUT MORE</p>
                                        <h3 className="pkg-footer-number ltr-text">
                                            {formatNumber(phoneNumber, i18n.language)}
                                        </h3>
                                    </div>
                                    <div className="pkg-footer-dots"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="cta-section">
                <div className="container text-center">
                    <h2>{t('ctaSection.title')}</h2>
                    <p>{t('ctaSection.subtitle')}</p>
                    <a href="#contact" className="btn btn-gold">{t('ctaSection.button')}</a>
                </div>
            </section>

            {/* Contact & Map Section */}
            <section className="section contact-section" id="contact">
                <div className="container">
                    <h2 className="text-center">{t('contact.title')}</h2>
                    <p className="text-center mb-4">{t('contact.subtitle')}</p>

                    <div className="contact-grid">
                        <div className="contact-info-card card">
                            <h3>{t('contact.info')}</h3>

                            <div className="contact-method">
                                <span className="method-icon">📍</span>
                                <div className="method-text">
                                    <strong>{t('contact.address')}</strong>
                                    <p>{t('contact.addressText')}</p>
                                </div>
                            </div>

                            <div className="contact-method">
                                <span className="method-icon">📞</span>
                                <div className="method-text">
                                    <strong>{t('contact.phone')}</strong>
                                    <p className="ltr-text">{formatNumber(phoneNumber, i18n.language)}</p>
                                </div>
                            </div>

                            <div className="contact-method">
                                <span className="method-icon">📧</span>
                                <div className="method-text">
                                    <strong>Email</strong>
                                    <p>info@deep-line.org</p>
                                </div>
                            </div>

                            <div className="contact-method">
                                <span className="method-icon">🕒</span>
                                <div className="method-text">
                                    <strong>{t('contact.hours')}</strong>
                                    <p style={{ whiteSpace: 'pre-line' }}>{t('contact.hoursText')}</p>
                                </div>
                            </div>
                        </div>

                        <div className="map-card card p-0">
                            <div className="map-wrapper">
                                <iframe
                                    src="https://www.google.com/maps?q=21.378729,39.800304&hl=en&z=15&output=embed"
                                    title="Deep Clean Location"
                                    allowFullScreen=""
                                    loading="lazy"
                                ></iframe>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
