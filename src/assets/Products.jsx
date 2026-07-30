import { useState } from "react";
import { useNavigate } from "react-router-dom";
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

function Products({ addToCart }){

     const [sizes, setSizes] = useState({});
     const [currentProduct, setCurrentProduct] = useState("");
     const [showSize, setShowSize] = useState(false);

     const [selectedProduct, setSelectedProduct] = useState(null);
     const [selectedSize, setSelectedSize] = useState("");
     const navigate = useNavigate();
return(

    <div className="product">
       <h1>🛍 Products</h1>
    
     {showSize && selectedProduct && (
      <div className="size-box">

      <img
      src={selectedProduct.image}
      width="120"
      alt=""
    />

    <p>Price : ₹{selectedProduct.price}</p>

    <p>Size : {selectedSize}</p>
   
    {showSize && selectedProduct && (

<div className="size-box">

<h3>Select Size</h3>

<button
 className={selectedSize === "S" ? "active-size" : ""}
 onClick={() => setSelectedSize("S")}>S</button>
<button
 className={selectedSize === "M" ? "active-size" : ""}
 onClick={() => setSelectedSize("M")}>M</button>
<button
 className={selectedSize === "L" ? "active-size" : ""}
 onClick={() => setSelectedSize("L")}>L</button>
<button
 className={selectedSize === "XL" ? "active-size" : ""}
 onClick={() => setSelectedSize("XL")}>XL</button>
<button
 className={selectedSize === "XXL" ? "active-size" : ""}
 onClick={() => setSelectedSize("XXL")}>XXL</button>

<br /><br />

<button
onClick={() => {

if(!selectedSize){
alert("Select Size");
return;
}

addToCart({
image: selectedProduct.image,
price: selectedProduct.price,
size: selectedSize
});

setShowSize(false);

navigate("/cart");

}}
>
OK
</button>

</div>

)}
  

   </div>
     )}
    <div className="card-container">
    <div className="card">
        <h2>MENS SHIRT</h2>
            <img
            src={mens1}
            alt="men"
            className="product-img"
             />
        
            <p>VOLAS - DUSKY MAROON REGULAR FIT VISCOSE BLEND SHIRT
                         Typically ₹799–₹599
            </p>
            <p>Price : ₹599</p>
            {sizes["mens1"] && (<p>Size : {sizes["mens1"]}</p>)}
            
            <button onClick={() => {
              setSelectedProduct({
              image: mens1,
              price: 599,
              id: "mens1"
              });
              setSelectedSize("");
              setShowSize(true);
              }}> 
              Add To Cart
             </button>
           
        </div>
        <div className="card">

            <h2> MENS SHIRT</h2>

            <img
            src={mens2} alt="watch"
            className="product-img"
             />

            <p>TIGC mens Orange Slim Fit solid Casual Shirt Casual Shirt 
                          4.8 (900 user reviews) ₹ 650-₹599 only
                        </p>
                    <p>Price : ₹399</p>  
                     {sizes["mens2"] && (<p>Size : {sizes["mens2"]}</p>)}                  
            
            <button onClick={() => {
              setSelectedProduct({
              image: mens2,
              price: 399,
              id: "mens2"
              });
              setSelectedSize("");
              setShowSize(true);
              }}> 
              Add To Cart
             </button>
        </div>
        <div className="card">

             <h2>MENS SHIRT</h2>
               
                    <img
                         src={mens3}
                         alt="watch"
                         className="product-img"
                         />
                    <p>
                     Vignette-Checkered Oversized Shirt Sale use  Comfort Slim Fit Casual Shirt price
                     ₹1500- ₹999
                    </p>

                    <p>Price : ₹889</p>
                     {sizes["mens3"] && (<p>Size : {sizes["mens3"]}</p>)}
                    
           <button onClick={() => {
              setSelectedProduct({
              image: mens3,
              price: 899,
              id: "mens3"
              });
              setSelectedSize("");
              setShowSize(true);
              }}> 
              Add To Cart
             </button>
                </div>
                <div className="card">

                    <h2>MENS SHIRT</h2>

                    <img
                         src={mens4}
                         alt="watch"
                         className="product-img"
                         />
                    <p>
                     Ochre Mustard Cotton Dobby Shirt
                     Typically ₹1600
                    </p>

                    <p>Price : ₹1500</p>
                    {sizes["mens4"] && (<p>Size : {sizes["mens4"]}</p>)}

                    
            <button onClick={() => {
              setSelectedProduct({
              image: mens4,
              price: 1500,
              id: "mens4"
              });
              setSelectedSize("");
              setShowSize(true);
              }}> 
              Add To Cart
             </button>
                </div>
                <div className="card">

                    <h2>MENS SHIRT</h2>

                    <img
                         src={mens5}
                         alt="watch"
                         className="product-img"
                         />
                    <p>
                      100% Cotton Enzyme Washed Regular Fit Shirt Wiht Contrast Stitch Line I Olive
                    </p>

                    <p>Price : ₹999</p>
                    {sizes["mens5"] && (<p>Size : {sizes["mens5"]}</p>)}

            <button onClick={() => {
              setSelectedProduct({
              image: mens5,
              price: 999,
              id: "mens5"
              });
              setSelectedSize("");
              setShowSize(true);
              }}> 
              Add To Cart
             </button>
                </div>
                <div className="card">

                    <h2>MENS SHIRT</h2>

                    <img
                         src={mens6}
                         alt="watch"
                         className="product-img"
                         />
                    <p>
                    Brown Cotton Shirt METRONAUT Men Striped Spread Collar Casual Shirt
                    </p>

                    <p>Price : ₹550</p>
                    {sizes["mens6"] && (<p>Size : {sizes["mens6"]}</p>)}

            <button onClick={() => {
              setSelectedProduct({
              image: mens6,
              price: 550,
              id: "mens6"
              });
              setSelectedSize("");
              setShowSize(true);
              }}> 
              Add To Cart
             </button>
                </div>
                <div className="card">

                    <h2>MENS SHIRT</h2>

                    <img
                         src={mens7}
                         alt="watch"
                         className="product-img"
                         />
                    <p>
                     HERE&NOW Men's Slim Fit Floral Opaque Printed Casual Shirt
                    </p>

                    <p>Price : ₹549</p>
                    {sizes["mens7"] && (<p>Size : {sizes["mens7"]}</p>)}

            <button onClick={() => {
              setSelectedProduct({
              image: mens7,
              price: 549,
              id: "mens7"
              });
              setSelectedSize("");
              setShowSize(true);
              }}> 
              Add To Cart
             </button>
                </div>
                <div className="card">

                    <h2>MENS SHIRT</h2>

                    <img
                         src={mens8}
                         alt="watch"
                         className="product-img"
                         />
                    <p>
                       Cotton Linen: Red Cotton Linen Shirts By The Souled Store
                    </p>

                    <p>Price : ₹899</p>
                    {sizes["mens8"] && (<p>Size : {sizes["mens8"]}</p>)}

                    
             <button onClick={() => {
              setSelectedProduct({
              image: mens8,
              price: 899,
              id: "mens8"
              });
              setSelectedSize("");
              setShowSize(true);
              }}> 
              Add To Cart
             </button>
                </div>
                <div className="card">

                    <h2>MENS SHIRT</h2>

                    <img
                         src={mens9}
                         alt="watch"
                         className="product-img"
                         />
                    <p>
                       Men's Latest Stylish Solid Plain Shirt Men Comfort Slim Fit Striped Casual Shirt
                    </p>

                    <p>Price : ₹799</p>
                    {sizes["mens9"] && <p>Size : {sizes["mens9"]}</p>}

            <button onClick={() => {
              setSelectedProduct({
              image: mens9,
              price: 799,
              id: "mens9"
              });
              setSelectedSize("");
              setShowSize(true);
              }}> 
              Add To Cart
             </button>
                </div>
                <div className="card">

                    <h2>MENS SHIRT</h2>

                    <img
                         src={mens10}
                         alt="watch"
                         className="product-img"
                         />
                    <p>
                       HIGHLANDER Striped Relaxed Cotton Casual Shirt (44) by Myntra
                    </p>

                    <p>Price : ₹699</p>
                    {sizes["mens10"] && (<p>Size : {sizes["mens10"]}</p>)}

           <button onClick={() => {
              setSelectedProduct({
              image: mens10,
              price: 699,
              id: "mens10"
              });
              setSelectedSize("");
              setShowSize(true);
              }}> 
              Add To Cart
             </button>
                </div>
                <div className="card">

                    <h2>MENS SHIRT</h2>

                    <img
                         src={mens11}
                         alt="watch"
                         className="product-img"
                         />
                    <p>
                       Cotton Linen: Twilight Cotton Linen Shirts By The Souled Store
                    </p>

                    <p>Price : ₹408</p>
                    {sizes["mens11"] && (<p>Size : {sizes["mens11"]}</p>)}

            <button onClick={() => {
              setSelectedProduct({
              image: mens11,
              price: 408,
              id: "mens11"
              });
              setSelectedSize("");
              setShowSize(true);
              }}> 
              Add To Cart
             </button>
                </div>
                <div className="card">

                    <h2>MENS SHIRT</h2>

                    <img
                         src={mens12}
                         alt="watch"
                         className="product-img"
                         />
                    <p>
                      Men's Satin Regular Fit Formal Shirt Men Comfort Slim Fit Striped Casual Shirt
                    </p>

                    <p>Price : ₹750</p>
                    {sizes["mens12"] && (
                    <p>Size : {sizes["mens12"]}</p>)}

          <button onClick={() => {
              setSelectedProduct({
              image: mens12,
              price: 750,
              id: "mens12"
              });
              setSelectedSize("");
              setShowSize(true);
              }}> 
              Add To Cart
             </button>
                </div>

            </div>

        </div>

    )

}
export default Products;
