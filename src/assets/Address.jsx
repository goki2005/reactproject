import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Address() {

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const navigate = useNavigate();

  const placeOrder = () => {

    if (!name || !phone || !address) {
      alert("Fill All Details");
      return;
    }

    navigate("/success");
  };

  return (
    <div className="address-page">

      <h1>Delivery Details</h1>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Enter Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <textarea
        placeholder="Enter Full Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />

      <button onClick={placeOrder}>
        Place Order
      </button>

    </div>
  );
}

export default Address;
