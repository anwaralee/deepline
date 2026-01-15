import { useTranslation } from 'react-i18next';
import { formatNumber } from '../i18n';
import SARIcon from './SARIcon';
import './PackageCard.css';

const PackageCard = ({ name, price, currency, period, features, isActive, onClick }) => {
    const { t, i18n } = useTranslation();

    const isSAR = currency === 'SAR' || currency === 'ر.س' || currency === 'ريال';

    return (
        <div className={`package-tab-row ${isActive ? 'active' : ''}`} onClick={onClick}>
            <div className="pkg-tab-left">
                <h4 className="pkg-tab-label">{name?.toUpperCase()}</h4>
                <div className="pkg-tab-price-wrap">
                    <span className="pkg-tab-currency">
                        {isSAR ? <SARIcon className="sar-symbol-icon" /> : currency}
                    </span>
                    <span className="pkg-tab-price">{formatNumber(price, i18n.language)}</span>
                    {period && <span className="pkg-tab-period">/ {period}</span>}
                </div>
            </div>

            <div className="pkg-tab-middle">
                <ul className="pkg-tab-features">
                    {features && features.length > 0 ? (
                        features.slice(0, 3).map((feature, index) => (
                            <li key={index}>
                                <span className="pkg-tab-check">✔</span> {feature}
                            </li>
                        ))
                    ) : (
                        <li>No features listed</li>
                    )}
                </ul>
            </div>

            <div className="pkg-tab-right">
                <button className="btn-pkg-action">{t('packages.cta') || 'PURCHASE NOW'}</button>
            </div>
        </div>
    );
};

export default PackageCard;
