function Success() {

  const orderId =
    "SV" + Math.floor(Math.random() * 100000);

  return (
    <div className="success-page">

      <h1>🎉 Order Successful</h1>

      <h2>Order ID : {orderId}</h2>

      <p>Your Order Has Been Confirmed ✅</p>

    </div>
  );
}

export default Success;