import React, { use, useEffect } from "react";
import { useState } from "react";
import {Html5QrcodeScanner} from "html5-qrcode";

const Scanner = () => {
    const [scanResult, setScanResult] = useState(null);

    useEffect(()=> {
        const scanner = new Html5QrcodeScanner('reader', {
        qrbox:{
            width:250,
            height:250,
        },
        fps: 5,
    });

    scanner.render(success, error);

    function success(result){
        scanner.clear();
        setScanResult(result);
    }

    function error(err){
        console.warn(err);
    }
    }, []);

  return (
    <div className="box-body">
      <img src="/create-section-hero.jpg" alt="hero section" />
      <br />
      {scanResult ? <div>Sucess: {scanResult}</div> : <div id="reader"></div>}

      
    </div>
  );
};

export default Scanner;