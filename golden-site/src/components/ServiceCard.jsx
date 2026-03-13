function ServiceCard({ title, text }) {
    return (
      <div className="service-card">
        <div className="icon">⭐</div>
        <h3 className="services-container-h3 ">{title}</h3>
        <p  className="services-container-p ">{text}</p>
      </div>
    );
  }
  
  export default ServiceCard;
  import "./Header.css";