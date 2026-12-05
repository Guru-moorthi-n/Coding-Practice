import "./App.css";
import { React } from "react";
import ReactDOM from "react-dom";
import Header from "./Components/Header";
import QRCode from "react-qr-code";
import { useState } from "react";

function App() {
  const [Value, setValue] = useState("");
  const [QRvisible, setQrVisible] = useState(false);

  const [QrFgColor, setQrFgColor] = useState("black");
  const [QrBgColor, setQrBgColor] = useState("white");

  const generateQRCodeHandler = () => {
    if (!Value) {
      return;
    }

    setQrVisible(true);
  };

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
                <input
                  placeholder="Enter your text, links, etc..."
                  type="text"
                  value={Value}
                  onChange={(e) => {
                    setValue(e.target.value);
                  }}
                />

                <label>Customize QR:</label>
                <div className="color-grid">
                  <label>
                    <input type="radio" className="colors black" />
                    Black
                  </label>
                  <label>
                    <input type="radio" className="colors brown" />
                    Brown
                  </label>
                  <label>
                    <input type="radio" className="colors green" />
                    Green
                  </label>
                  <label>
                    <input type="radio" className="colors red" />
                    Red
                  </label>
                  <label>
                    <input type="radio" className="colors blue" />
                    Blue
                  </label>
                </div>

                <div className="generate-btn-box">
                  <button
                    className="gen-qr-btn"
                    onClick={generateQRCodeHandler}
                  >
                    Generate QR Code
                  </button>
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

                <label>Upload QR image:</label>
                <br />
                <div className="upload-box">
                  <button className="upload-btn">
                    Click to Upload QR Image{" "}
                    <i class="fa fa-upload" aria-hidden="true"></i>
                  </button>

                  <div className="progress-bar">
                    <lable>Uploading:</lable>
                    <progress id="file" value="32" max="100">
                      32%
                    </progress>
                  </div>

                  <p>or</p>
                  <button className="camera-btn">
                    Scan with Camera
                    <i class="fa fa-camera" aria-hidden="true"></i>
                  </button>
                </div>

                <div className="scan-qr-btn-box">
                  <button className="scan-qr-btn">Scan QR Code</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="output-box">
          <div className="genarator-title">
            <h2>Output</h2>
          </div>
          <div className="output-body">
            <div className="create-qr-output">
              <h3>
                {"("}1{") "}Generated QR Image:
              </h3>
              {QRvisible && (
                <div className="output-qr-img-container">
                  {QRvisible && 
                      <QRCode className="QR-code" fgColor={QrFgColor} bgColor={QrBgColor} value={Value}/>
                  }
                  {/* <img className="QR-code" src="/sample-qr.png" alt="qr-code" /> */}

                  <div className="QR-right-side">
                    <select className="">
                      <option>32px</option>
                      <option>64px</option>
                      <option>128px</option>
                    </select>

                    <select className="img-format">
                      <option>PNG</option>
                      <option>JPG</option>
                      <option>PDF</option>
                    </select>

                    <button>Download QR</button>
                  </div>
                </div>
              )}
              {!QRvisible && <p>No QR is available. Please, create one.</p>}
            </div>
            <div className="scan-qr-output">
              <h3>
                {"("}2{") "}Scanned QR Results:
              </h3>
              {false && <p>No scnanned Output. Please scan one.</p>}

              {true && (
                <div className="output-scanned-qr-container">
                  <p>
                    Sample Result Content: jsodijfodsjpf jdsf nsdf.
                    sdjhfojdshfjdshjkjsdbfjhdshi sjdhfiudsh
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;