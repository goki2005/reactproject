import { useNavigate } from "react-router-dom";
import twoss from "./twoss.jpg";
import mens1 from "./mens1.jpg";
import mens2 from "./mens2.jpg";
import mens3 from "./mens3.jpg";
import mens4 from "./mens4.jpg";
import mens5 from "./mens5.jpg";
import mens6 from "./mens6.jpg";
import mens7 from "./mens7.jpg";
import mens8 from "./mens8.jpg";
import mens9 from "./mens9.jpg";
import mens10 from "./mens10.jpg";
import mens11 from "./mens11.jpg";
import mens12 from "./mens12.jpg";
import mens13 from "./mens13.jpg";
import mens14 from "./mens14.jpg";

function Home(){
     const navigate = useNavigate();
  return(

  <div className="conts">

    <div className="home">

          <h1>
              Welcome to StyleVerse
          </h1>
 
          <p>
              StyleVerse is your one-stop destination for premium watches and elegant sarees. 
              We bring together fashion, tradition, and modern style to provide customers with a unique shopping experience.
          </p>

          <img src={twoss} alt="watch" />

          <button>
              See More
          </button>

          <h1 className="title"> MENS COLLECTIONS</h1>

    <div className="cont1">
      <div className="image-card">

          <img src={mens1} alt="watch" />

          <button className="shop-btn"
             onClick={() => navigate("/products")}
          >
             Shop Now
          </button>

      </div>
      <div className="image-card">

         <img src={mens2} alt="watch" />

          <button
             className="shop-btn" 
            onClick={() => navigate("/products")}
          >
            Shop Now
          </button>

      </div>
    <div className="image-card">

         <img src={mens3} alt="watch" />

         <button
            className="shop-btn"
            onClick={() => navigate("/products")}
          >
           Shop Now
         </button>

    </div>

    <div className="image-card">

        <img src={mens4} alt="watch" />

         <button
           className="shop-btn"
           onClick={() => navigate("/products")}
          >
           Shop Now
         </button>

    </div>

     <div className="image-card">

      <img src={mens5} alt="watch" />

      <button
        className="shop-btn"
        onClick={() => navigate("/products")}
      >
        Shop Now
      </button>

    </div>
    <div className="image-card">

      <img src={mens6} alt="watch" />

      <button
        className="shop-btn"
        onClick={() => navigate("/products")}
      >
        Shop Now
      </button>

    </div>
    </div>
           <h1>COLLECTIONS</h1>

    <div className="collection-container">

          <img
          src={mens7}
          alt="Watch"
          className="collection-img"
          />

    <div className="collection-content">

            <h1>
              Looking back at an iconic line
            </h1>

            <p>
               Our Saree Collection features elegant silk, cotton, georgette,
               and designer sarees crafted with premium quality fabrics.
               Perfect for weddings, festivals, parties, and daily wear,
               our sarees combine tradition, comfort, and modern fashion
               at affordable prices.
            </p>

      </div>
        <div>
          <img src={mens8}
          alt="Watch"
          className="collection-img"/>
        </div>

      </div>
      <div className="hometes">
        <div className="image-card">
          <img src={mens9} alt="watch" />
          <button className="shop-btn" onClick={() => navigate("/products")}> Shop Now</button>

    </div>
    <div className="image-card">
       <img src={mens10} alt="watch" />
       <button className="shop-btn" onClick={() => navigate("/products")}> Shop Now</button>
      
    </div>
    <div className="image-card">

      <img src={mens11} alt="watch" />
      <button className="shop-btn" onClick={() => navigate("/products")}> Shop Now</button>

    </div>
    <div className="image-card">

      <img src={mens12} alt="watch" />
      <button className="shop-btn" onClick={() => navigate("/products")}> Shop Now</button>

    </div>
    <div className="image-card">

      <img src={mens13} alt="watch" />
      <button className="shop-btn" onClick={() => navigate("/products")}> Shop Now</button>

    </div>
  
    <div className="image-card">

      <img src={mens14} alt="watch" />
      <button className="shop-btn" onClick={() => navigate("/products")}> Shop Now</button>

    </div>
            
    </div>
    </div>

    </div>

  )

};

export default Home