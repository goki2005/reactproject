function Contact() {
  return (
    <div className="contact">

      <h1>Contact Us</h1>

      <p>📍 Address: Coimbatore, Tamil Nadu, India</p>
      <p>📞 Phone: +91 ************</p>
      <p>📧 Email: watchstore@gmail.com</p>

      <h2> LOCATION </h2>

      <iframe
        src="https://www.google.com/maps?q=Coimbatore&output=embed"
        width="600"
        height="350"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        title="location"
      ></iframe>

    </div>
  );
}

export default Contact;
   