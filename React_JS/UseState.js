import { useState } from 'react';
import './App.css';

function App() {

  const [order, setOrder] = useState({
    customerName: "",
    phone: "",
    cakeFlavor: "",
    message: ""
  });

  const handleChange = (e) => {
    setOrder(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="page-wrapper">

      <div className="form">
        <h2 className="title">Crave & Crunch – Cake Order Form</h2>

        <label>Customer Name</label>
        <input
          placeholder="Enter your name"
          name="customerName"
          value={order.customerName}
          onChange={handleChange}
        />

        <label>Phone Number</label>
        <input
          placeholder="Enter phone number"
          name="phone"
          value={order.phone}
          onChange={handleChange}
        />

        <label>Cake Flavour</label>
        <input
          placeholder="Chocolate / Vanilla / Red Velvet"
          name="cakeFlavor"
          value={order.cakeFlavor}
          onChange={handleChange}
        />

        <label>Message on Cake</label>
        <input
          placeholder="Happy Birthday, Congrats, etc."
          name="message"
          value={order.message}
          onChange={handleChange}
        />

        <div className="flex">
          <button>Place Order</button>
        </div>
      </div>

    </div>
  );
}

export default App;
