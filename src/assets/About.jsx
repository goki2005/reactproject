
import mens1 from "./mens1.jpg";
import mens2 from "./mens2.jpg";
function About() {
  return (
    <div className="about-container">

      <h1>About Our Store</h1>
      <img src={mens2} alt="watch" className="about-img" />

      <p>
        Welcome to our mens Shopping Website. 
        We provide premium quality watches with modern designs 
        and affordable prices for all customers.
      </p>

      <p>
        Whether you are dressing for the office, a special event, or everyday wear,
      </p>

      <p>
         our men's collection provides the perfect blend of style and affordability to match your personality.
      </p>
       

        <div className="about-box">

        <h2>Why Choose Our Collection?</h2>
    

        <ul>
          <li>✔ Premium Quality Fabric</li>
          <li>✔ Stylish and Modern Designs</li>
          <li>✔ Comfortable Fit</li>
          <li>✔ Affordable Prices</li>
          <li>✔ Latest Fashion Trends</li>

        </ul>

      </div>
      <div>
          <h1>Thank you</h1>
          <p>
              Thank you for choosing StyleVerse. We are committed to bringing you the best shopping experience with quality products, secure transactions, and timely delivery. Happy Shopping! 🛍️👗
          </p>
      </div>
  
    </div>
  
  );
}

export default About;