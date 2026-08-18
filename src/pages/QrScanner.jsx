import React, {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  Html5Qrcode,
} from "html5-qrcode";

import {
  useNavigate,
} from "react-router-dom";


const QrScanner = () => {

  const scannerRef = useRef(null);

  const navigate = useNavigate();

  const [result, setResult] = useState("");

  const [error, setError] = useState("");

  const [scanning, setScanning] = useState(true);


  useEffect(() => {

    const scanner =
      new Html5Qrcode("qr-reader");

    scannerRef.current = scanner;


    const startScanner = async () => {

      try {

        setError("");

        setScanning(true);


        await scanner.start(

          {
            facingMode: "environment",
          },

          {
            fps: 10,

            qrbox: {
              width: 250,
              height: 250,
            },
          },


          async (decodedText) => {

            console.log(
              "QR Code:",
              decodedText
            );


            // Prevent multiple scans
            if (!scanning) {
              return;
            }


            setScanning(false);

            setResult(decodedText);


            try {

              await scanner.stop();

            } catch (error) {

              console.log(
                "Scanner stop error:",
                error
              );

            }


            /*
              QR should contain only customer ID.

              Example:

              QR = 1

              Result:

              /subscriber/1
            */

            const customerId =
              decodedText.trim();


            if (!customerId) {

              setError(
                "Invalid QR code."
              );

              return;

            }


            navigate(
              `/subscriber/${customerId}`
            );

          },


          () => {

            // Ignore continuous
            // scanning errors

          }

        );

      } catch (error) {

        console.error(
          "QR Scanner Error:",
          error
        );


        setError(
          "Unable to access camera. Please allow camera permission."
        );

        setScanning(false);

      }

    };


    startScanner();


    return () => {

      if (scannerRef.current) {

        scannerRef.current
          .stop()
          .catch(() => {});

      }

    };

  }, [navigate]);


  return (

    <div
      style={{
        minHeight: "100vh",
        padding: "30px 20px",
        textAlign: "center",
        background: "#f5f7fa",
      }}
    >

      <h1>
        Scan Subscriber QR Code
      </h1>


      <p>
        Place the subscriber QR code
        inside the box.
      </p>


      {/* Scanner */}

      <div
        id="qr-reader"
        style={{
          width: "100%",
          maxWidth: "400px",
          margin: "25px auto",
          background: "#ffffff",
          borderRadius: "12px",
          overflow: "hidden",
        }}
      >
      </div>


      {/* Success */}

      {result && (

        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            background: "#e8f8ee",
            color: "#198754",
            borderRadius: "8px",
          }}
        >

          <h3>
            QR Scanned Successfully
          </h3>

          <p>
            Subscriber ID: {result}
          </p>

        </div>

      )}


      {/* Error */}

      {error && (

        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            background: "#fdecec",
            color: "#dc3545",
            borderRadius: "8px",
          }}
        >

          {error}

        </div>

      )}

    </div>

  );

};

export default QrScanner;