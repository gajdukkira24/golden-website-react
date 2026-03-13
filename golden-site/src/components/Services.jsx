import ServiceCard from "./ServiceCard";

function Services() {
  return (
    <section className="services">
      <h2 className="services-title">SERVICES</h2>

      <div className="services-container">
        <ServiceCard
          title="E-Commerce"
          text="Proin iaculis purus consequat sem cure digni ssim. Donec porttitora entum suscipit aenean rhoncus posuere odio in tincidunt."
        />

        <ServiceCard
          title="Responsive Web"
          text="Proin iaculis purus consequat sem cure digni ssim. Donec porttitora entum suscipit aenean rhoncus posuere odio in tincidunt."
        />

        <ServiceCard
          title="Web Security"
          text="Proin iaculis purus consequat sem cure digni ssim. Donec porttitora entum suscipit aenean rhoncus posuere odio in tincidunt."
        />
      </div>
    </section>
  );
}

export default Services;
import "./Header.css";