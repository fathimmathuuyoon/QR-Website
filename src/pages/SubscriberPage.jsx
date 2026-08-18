import {
  useEffect,
  useState,
} from "react";

import {
  useParams,
} from "react-router-dom";

import axios from "axios";

import SubscriberDetails from "../components/SubscriberDetails";
import BillForm from "../components/BillForm";


function SubscriberPage() {

  const { customerId } = useParams();

  const [customer, setCustomer] = useState(null);

  const [bills, setBills] = useState([]);

  const [totalBills, setTotalBills] = useState(0);

  const [totalAmount, setTotalAmount] = useState(0);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");


  // DJANGO API BASE URL

  const API_URL =
    "http://127.0.0.1:8000/api/v1/customer";


  // GET CUSTOMER

  const getCustomer = async () => {

    try {

      setLoading(true);

      setError("");


      const url =
        `${API_URL}/qr/subscriber/${customerId}/`;


      console.log(
        "Getting customer:",
        url
      );


      const response =
        await axios.get(url);


      console.log(
        "Customer response:",
        response.data
      );


      if (response.data.success) {

        setCustomer(
          response.data.customer
        );

      } else {

        setError(
          response.data.message ||
          "Unable to load subscriber information."
        );

      }

    } catch (error) {

      console.error(
        "Customer API Error:",
        error
      );

      console.error(
        "Status:",
        error.response?.status
      );

      console.error(
        "Response:",
        error.response?.data
      );


      setError(
        error.response?.data?.message ||
        "Unable to load subscriber information."
      );

    } finally {

      setLoading(false);

    }

  };


  // GET ALL BILLS

  const getBills = async () => {

    try {

      const url =
        `${API_URL}/qr/subscriber/${customerId}/bills/`;


      console.log(
        "Getting bills:",
        url
      );


      const response =
        await axios.get(url);


      console.log(
        "Bills response:",
        response.data
      );


      if (response.data.success) {

        setBills(
          response.data.bills || []
        );


        setTotalBills(
          response.data.total_bills || 0
        );


        setTotalAmount(
          response.data.total_amount || 0
        );

      } else {

        console.error(
          "Bills API returned success=false:",
          response.data
        );

      }

    } catch (error) {

      console.error(
        "Bills API Error:",
        error
      );

      console.error(
        "Status:",
        error.response?.status
      );

      console.error(
        "Response:",
        error.response?.data
      );

    }

  };


  // LOAD DATA

  useEffect(() => {

    if (!customerId) {

      console.error(
        "Customer ID is missing from URL."
      );


      setError(
        "Customer ID is missing from the URL."
      );


      setLoading(false);

      return;

    }


    console.log(
      "Customer ID:",
      customerId
    );


    getCustomer();

    getBills();

  }, [customerId]);


  // BILL ADDED CALLBACK

  const handleBillAdded = () => {

    console.log(
      "Bill added successfully. Refreshing bills..."
    );


    getBills();

  };


  // LOADING SCREEN

  if (loading) {

    return (

      <div className="loading-screen">

        <div className="loader">
        </div>

        <p>
          Loading subscriber...
        </p>

      </div>

    );

  }


  // ERROR SCREEN

  if (error) {

    return (

      <div className="error-screen">

        <div className="error-card">

          <div className="error-icon">
            !
          </div>


          <h2>
            Unable to Load
          </h2>


          <p>
            {error}
          </p>

        </div>

      </div>

    );

  }


  // PAGE

  return (

    <div className="page">


      
     {/* HEADER */}
  

      <header className="header">

        <div className="header-content">

          <div className="brand">

            <div className="brand-mark">
              D
            </div>


            <div>

              <h1>
                Subscriber Portal
              </h1>

              <span>
                Secure Billing
              </span>

            </div>

          </div>

        </div>

      </header>


      {/* =================================================
          MAIN
       */}

      <main className="main-container">


        {/* 
            SUBSCRIBER DETAILS
         */}

        <SubscriberDetails
          customer={customer}
        />


        {/* 
            ADD BILL
            Only active subscribers can add bills
         */}

        {customer?.is_active && (

          <BillForm
            customerId={customerId}
            onBillAdded={handleBillAdded}
          />

        )}


        {/* 
            INACTIVE CUSTOMER MESSAGE
         */}

        {!customer?.is_active && (

          <div className="inactive-message">

            <p>
              This subscriber does not have an active
              membership. New bills cannot be added.
            </p>

          </div>

        )}


        {/* 
            BILL HISTORY
         */}

        <section className="bills-section">


          <div className="section-heading">

            <div>

              <span className="section-label">
                BILL HISTORY
              </span>


              <h2>
                Previous Bills
              </h2>

            </div>


            <div className="bill-count">

              {totalBills} Bills

            </div>

          </div>


          {/* 
              NO BILLS
           */}

          {bills.length === 0 ? (

            <div className="empty-state">

              <div className="empty-icon">
                ₹
              </div>


              <h3>
                No bills yet
              </h3>


              <p>
                No bills have been added
                for this subscriber.
              </p>

            </div>

          ) : (

            /* 
               BILL LIST
             */

            <div className="bill-list">

              {bills.map((bill) => (

                <div
                  className="bill-row"
                  key={bill.id}
                >


                  {/* BILL NUMBER */}

                  <div className="bill-number">

                    <span>
                      BILL NUMBER
                    </span>


                    <strong>
                      {bill.bill_number}
                    </strong>

                  </div>


                  {/* BILL DATE */}

                  <div className="bill-date">

                    <span>
                      DATE
                    </span>


                    <strong>

                      {bill.created_at

                        ? new Date(
                            bill.created_at
                          ).toLocaleDateString(
                            "en-IN",
                            {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            }
                          )

                        : "-"

                      }

                    </strong>

                  </div>


                  {/* BILL AMOUNT */}

                  <div className="bill-amount">

                    ₹

                    {Number(
                      bill.bill_amount || 0
                    ).toLocaleString(
                      "en-IN",
                      {
                        minimumFractionDigits: 2,
                      }
                    )}

                  </div>


                </div>

              ))}

            </div>

          )}


          {/* =================================================
              TOTAL
          ================================================= */}

          <div className="total-section">


            <div>

              <span>
                TOTAL BILLS
              </span>


              <strong>
                {totalBills}
              </strong>

            </div>


            <div className="total-amount">

              <span>
                TOTAL AMOUNT
              </span>


              <strong>

                ₹

                {Number(
                  totalAmount || 0
                ).toLocaleString(
                  "en-IN",
                  {
                    minimumFractionDigits: 2,
                  }
                )}

              </strong>

            </div>


          </div>


        </section>


      </main>


      {/* =================================================
          FOOTER
      ================================================= */}

      <footer>

        <p>
          Secure Subscriber Billing Portal
        </p>

      </footer>


    </div>

  );

}


export default SubscriberPage;