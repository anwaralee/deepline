import './ServiceCard.css';

const ServiceCard = ({ image, title, description, icon }) => {
    return (
        <div className="service-card">
            <div className="service-image-container">
                <img src={image} alt={title} className="service-image" />
                <div className="service-overlay">
                    <div className="service-icon-small">{icon}</div>
                    <div className="service-content">
                        <h3 className="service-title">{title}</h3>
                        <p className="service-desc">{description}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServiceCard;
