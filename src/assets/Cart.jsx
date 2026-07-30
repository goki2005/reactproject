import { useState } from "react";
import { useNavigate } from "react-router-dom";
function Cart({ total = 0, cartItems = [], removeFromCart }) {
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  return (
    <div className="cart-page">

      <h1>Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <p> Style-Verse Shops</p>
      ) : (
        cartItems.map((item, index) => (
          <div key={index} className="cart-card">
            <button
           className="remove-btn"
            onClick={() => removeFromCart(index)}
            >
            X
          </button>

            <img
              src={item.image}
              alt="shirt"
              width="120"
            />

            <p>Price : ₹{item.price}</p>

            <p>Size : {item.size}</p>

          </div>
        ))
      )}
      
      {cartItems.length > 0 && (
        <button
       className="buy-now-btn"
       onClick={() => navigate("/address")}
       >
       Buy Now
       </button>
  
       )}

      <h2>Total : ₹{total}</h2>

    </div>
  );
}

export default Cart;