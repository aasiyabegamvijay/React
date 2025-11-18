import { useState } from "react";
import "./App.css";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-box">
      <h2>Add Cupcakes to Your Order</h2>
      <p className="count-display">Quantity: {count}</p>

      <div className="btn-group">
        <button onClick={() => setCount(count + 1)}>+ Add One</button>
        <button onClick={() => count > 0 && setCount(count - 1)}>- Remove One</button>
      </div>

      <button 
        className="reset-btn" 
        onClick={() => setCount(0)}
      >
        Reset Quantity
      </button>
    </div>
  );
}

export default Counter;
