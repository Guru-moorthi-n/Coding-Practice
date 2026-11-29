import "./App.css";
import React from "react";
import Header from "./Components/Header";

function App() {
  return (
    <div className="main-container">
      <div className="header-container">
        <Header />
      </div>
      <div className="body-container">
        <div className="qr-code-generator">
          <div className="genarator-title">
            <h2>Create and Scan QR Code:</h2>
          </div>

          <div className="genarator-div">
            <div className="gen-left">
              <div className="box-titles">
                <img src="/number-1.png" alt="number-1" className="numbers" />
                <h2>Create QR Code</h2>
              </div>

              <div className="box-body">
                <img src="/qr-code-generator.png" alt="hero section" />

                <label>Enter Your Content:</label>
                <br />
                <input placeholder="Enter your text, links, etc..." />

                <label>Customize QR:</label>
                <div className="color-grid">
                  <input type="radio" className="colors black" />
                  <input type="radio" className="colors brown" />
                  <input type="radio" className="colors green" />
                  <input type="radio" className="colors red" />
                  <input type="radio" className="colors blue" />
                </div>

                <div className="generate-btn-box">
                  <button className="gen-qr-btn">Generate QR Code</button>
                </div>
              </div>
            </div>
            <div className="gen-right">
              <div className="box-titles">
                <img src="/number-2.png" alt="number-2" className="numbers" />
                <h2>Scan QR Code</h2>
              </div>

              <div className="box-body">
                <img src="/create-section-hero.jpg" alt="hero section" />
              </div>
            </div>
          </div>
        </div>

        <div className="output-box">
          <div className="genarator-title">
            <h2>Output</h2>
          </div>
          <div className="output-body"></div>
        </div>
      </div>
    </div>
  );
}

export default App;