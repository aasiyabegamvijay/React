import React, { useState } from 'react';
import img from "./img/cake2.jpg";
import img1 from "./img/logo.jpg";
import './Form.css';

function ConditionalRendering() {
  const [isUserLogged, setIsUserLogged] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleLogin = () => {
    setIsUserLogged(true);
    setShowSuccess(false);
  };

  const handleLogout = () => {
    setIsUserLogged(false);
    setShowSuccess(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Show success popup
    setShowSuccess(true);

    // Wait 1.5 seconds, then logout & hide message
    setTimeout(() => {
      setIsUserLogged(false);
      setShowSuccess(false);
    }, 1500);
  };

  return (
    <div className="main-container">

      {/* TOP SUCCESS POPUP */}
      {showSuccess && (
        <div className="top-popup">
          ✔ Logged in Successfully!
        </div>
      )}

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-left">
          <img src={img1} alt="logo" className="nav-logo" />
          <h2 className="nav-brand">Crave & Crunch</h2>
        </div>

        <div className="nav-right">
          {!isUserLogged ? (
            <button className="nav-btn" onClick={handleLogin}>Login</button>
          ) : (
            <button className="nav-btn" onClick={handleLogout}>Logout</button>
          )}
        </div>
      </nav>

      {/* HERO SECTION */}
      <div className="hero-section">

        {/* WHEN NOT LOGGED IN */}
        {!isUserLogged && (
          <div className="hero-content">
            <div className="hero-left">
              <h1 className="hero-title">Delicious Bites, Delivered Fresh!</h1>

              <p className="hero-text">
                Satisfy your cravings with freshly made treats.  
                A single click brings the crunch to your door.
              </p>

              <button className="hero-btn" onClick={handleLogin}>
                Login to Order
              </button>
            </div>

            <div className="hero-right">
              <img src={img} className="hero-img" alt="Cake" />
            </div>
          </div>
        )}

        {/* WHEN LOGGED IN */}
        {isUserLogged && (
          <div className="hero-content">
            <div className="hero-left">
              <h2 className="hero-title">Enter Your Details</h2>

              <form className="info" onSubmit={handleSubmit}>
                <label>Name:</label>
                <input type="text" required />

                <label>Email:</label>
                <input type="email" required />

                <label>Phone:</label>
                <input type="number" required />

                <button className="logout-btn" type="submit">
                  Submit
                </button>
              </form>
            </div>

            <div className="hero-right">
              <img src={img} className="hero-img" alt="Cake" />
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default ConditionalRendering;
