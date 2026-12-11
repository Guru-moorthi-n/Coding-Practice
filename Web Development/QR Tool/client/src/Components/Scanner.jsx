import React, { use, useEffect, useRef } from "react";
import { useState } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";

function Scanner({ sendData }) {
  const [scanResult, setScanResult] = useState(null);
  const scannerRef = useRef(null);

  useEffect(() => {
    const scanner = new Html5QrcodeScanner("reader", {
      qrbox: {
        width: 250,
        height: 250,
      },
      fps: 5,
    });

    scanner.render(success, error);

    function success(result) {
      // scanner.pause();
      setScanResult(result);
    }

    function error(err) {
      const message = String(err);

      if (!message.includes("NotFoundException")) {
        console.warn(message);
      }
    }

    scannerRef.current = scanner;

    return () => {
      scanner.clear().catch((err) => {
        console.error("Failed to clear QR scanner:", err);
      });
    };
  }, []);

  useEffect(() => {
    sendData(scanResult);
  }, [scanResult, sendData]);

  // function handleScanAgain() {
  //   setScanResult(null);
  //   scannerRef.current?.resume();
  // }

  return (
    <div className="box-body">
      <img src="/create-section-hero.jpg" alt="hero section" />
      <div id="reader"></div>
      {/* {scanResult && <button onClick={handleScanAgain}>Scan Again</button>} */}
    </div>
  );
}

export default Scanner;