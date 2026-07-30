import { BrowserRouter, Routes, Route, Link, Navigate, }
from "react-router-dom";

import { useState } from "react";

import Home from "./assets/Home.jsx";
import Products from "./assets/Products.jsx";
import Cart from "./assets/Cart.jsx";
import About from "./assets/About.jsx";
import Contact from "./assets/Contact.jsx";
import Login from "./assets/Login.jsx";

import "./App.css";
import Address from "./assets/Address.jsx";
import Success from "./assets/Success.jsx";


function App(){

    const [total, setTotal] = useState(0);
    const [cartItems, setCartItems] = useState([]);

    const addToCart = (item) => {

     setCartItems([...cartItems, item]);
     setTotal(total + item.price);
     };


    const removeFromCart = (indexToRemove) => {

     const updatedCart = cartItems.filter(
      (_, index) => index !== indexToRemove
     );

       setCartItems(updatedCart);

      const newTotal = updatedCart.reduce(
        (sum, item) => sum + item.price,
         0
         );

        setTotal(newTotal);
        };

      const isLoggedIn =
       localStorage.getItem("login") === "true";


  return(

    <BrowserRouter>

      {/* Navbar */}
     {isLoggedIn && (
      <nav>
        <h1 className="tit">StyleVerse–Online Mens Shop</h1>

        <h1 className="logo">
          
        </h1>

        <div className="menu">

        
          <Link to="/home">Home</Link>

          <Link to="/products">
            Products
          </Link>

          <Link to="/cart">
            Cart 
          </Link>

          <Link to="/about">
            About
          </Link>

          <Link to="/contact">
            Contact
          </Link>


        </div>

      </nav>
     )}

      {/* Routes */}

      <Routes>
        <Route
            path="/login"
            element={<Login />}
             />
 

        <Route
          path="/"
            element={<Navigate to="/login" />}
           />

           <Route
             path="/home"
             element={
            isLoggedIn
            ? <Home />
            : <Navigate to="/login" />
           }
         />
          <Route
           path="/products"
           element={
           isLoggedIn
           ? <Products addToCart={addToCart} />
          : <Navigate to="/login" />
          }
          />

        <Route
         path="/cart"
         element={
         isLoggedIn ? (
        <Cart
          total={total}
           cartItems={cartItems}
             removeFromCart={removeFromCart}
            />
           ) : (
          <Navigate to="/login" />
           )
           }
          />

        <Route
         path="/about"
           element={
            isLoggedIn
            ? <About />
         : <Navigate to="/login" />
  }
/>

<Route
  path="/contact"
  element={
    isLoggedIn
      ? <Contact />
      : <Navigate to="/login" />
  }
/>
<Route
  path="/address"
  element={<Address />}
/>

<Route
  path="/success"
  element={<Success />}
/>

      </Routes>


    </BrowserRouter>

  )

}

export default App;