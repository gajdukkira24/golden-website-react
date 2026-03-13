import { useState } from "react";
import Input from "./Input";

function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <footer>
    <section className="contact">
      <h2 className="services-titles">CONTACT US</h2>

      <form onSubmit={handleSubmit} className="contact-form">
  <div className="form-left">
    <Input name="name" placeholder="Your Name" onChange={handleChange} />
    <Input name="email" placeholder="Your Email" onChange={handleChange} />
    <Input name="subject" placeholder="Subject" onChange={handleChange} />
  </div>

  <div className="form-right">
    <textarea
      className="text-input"
      name="message"
      placeholder="Your Message"
      onChange={handleChange}
    />
  </div>

  <button className="btn-submit" type="submit">SEND MESSAGE</button>
</form>
    </section>
    </footer>
  );
}

export default Contact;
import "./Header.css";