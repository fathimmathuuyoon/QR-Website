import {
  useState,
} from "react";

import axios from "axios";


function BillForm({
  customerId,
  onBillAdded,
}) {


  const [billNumber, setBillNumber] =
    useState("");


  const [billAmount, setBillAmount] =
    useState("");


  const [loading, setLoading] =
    useState(false);


  const [message, setMessage] =
    useState("");


  const [error, setError] =
    useState("");


  // DJANGO API BASE URL

  const API_URL =
    "http://127.0.0.1:8000/api/v1/customer";


  // SUBMIT BILL

  const handleSubmit = async (event) => {

    event.preventDefault();


    setMessage("");

    setError("");


    // CHECK CUSTOMER ID

    if (!customerId) {

      setError(
        "Customer ID is missing."
      );

      console.error(
        "BillForm: customerId is undefined"
      );

      return;

    }


    // VALIDATE BILL NUMBER

    if (!billNumber.trim()) {

      setError(
        "Please enter the bill number."
      );

      return;

    }


    // VALIDATE BILL AMOUNT

    if (!billAmount) {

      setError(
        "Please enter the bill amount."
      );

      return;

    }


    if (Number(billAmount) <= 0) {

      setError(
        "Bill amount must be greater than 0."
      );

      return;

    }


    try {

      setLoading(true);


      // =================================================
      // POST URL
      // =================================================

      const url =
        `${API_URL}/qr/subscriber/${customerId}/bill/`;


      console.log(
        "Adding bill:",
        url
      );


      // =================================================
      // REQUEST DATA
      // =================================================

      const requestData = {

        bill_number:
          billNumber.trim(),

        bill_amount:
          billAmount,

      };


      console.log(
        "Bill data:",
        requestData
      );


      // =================================================
      // POST BILL
      // =================================================

      const response =
        await axios.post(
          url,
          requestData
        );


      console.log(
        "Bill response:",
        response.data
      );


      // =================================================
      // SUCCESS
      // =================================================

      if (response.data.success) {

        setMessage(
          "Bill added successfully."
        );


        // Clear form

        setBillNumber("");

        setBillAmount("");


        // Refresh bill list

        if (onBillAdded) {

          onBillAdded();

        }

      } else {

        setError(
          response.data.message ||
          "Unable to add bill."
        );

      }


    } catch (error) {

      console.error(
        "Bill API Error:",
        error
      );


      console.error(
        "Request URL:",
        error.config?.url
      );


      console.error(
        "Status:",
        error.response?.status
      );


      console.error(
        "Response:",
        error.response?.data
      );


      // =================================================
      // DJANGO ERROR MESSAGE
      // =================================================

      const responseData =
        error.response?.data;


      setError(

        responseData?.message ||

        responseData?.bill_number?.[0] ||

        responseData?.bill_amount?.[0] ||

        "Unable to add bill."

      );


    } finally {

      setLoading(false);

    }

  };


  // =====================================================
  // UI
  // =====================================================

  return (

    <section className="bill-form-card">


      {/* =================================================
          HEADING
      ================================================= */}

      <div className="section-heading">

        <div>

          <span className="section-label">
            NEW ENTRY
          </span>


          <h2>
            Add New Bill
          </h2>

        </div>

      </div>


      {/* =================================================
          FORM
      ================================================= */}

      <form
        onSubmit={handleSubmit}
        className="bill-form"
      >


        {/* =================================================
            BILL NUMBER
        ================================================= */}

        <div className="form-group">

          <label>
            Bill Number
          </label>


          <input
            type="text"
            placeholder="Enter bill number"
            value={billNumber}
            onChange={(event) =>
              setBillNumber(
                event.target.value
              )
            }
            disabled={loading}
          />

        </div>


        {/* =================================================
            BILL AMOUNT
        ================================================= */}

        <div className="form-group">

          <label>
            Bill Amount
          </label>


          <div className="amount-input">

            <span>
              ₹
            </span>


            <input
              type="number"
              min="0"
              step="0.01"
              placeholder="0.00"
              value={billAmount}
              onChange={(event) =>
                setBillAmount(
                  event.target.value
                )
              }
              disabled={loading}
            />

          </div>

        </div>


        {/* =================================================
            ERROR
        ================================================= */}

        {error && (

          <div className="form-error">

            {error}

          </div>

        )}


        {/* =================================================
            SUCCESS
        ================================================= */}

        {message && (

          <div className="form-success">

            {message}

          </div>

        )}


        {/* =================================================
            BUTTON
        ================================================= */}

        <button
          type="submit"
          className="add-bill-button"
          disabled={loading}
        >

          {loading
            ? "Saving..."
            : "ADD BILL"
          }

        </button>


      </form>


    </section>

  );

}


export default BillForm;