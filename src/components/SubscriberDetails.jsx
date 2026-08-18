



function SubscriberDetails({
  customer,
}) {

  if (!customer) {
    return null;
  }


  return (

    <section className="subscriber-card">


      <div className="subscriber-top">


        <div className="avatar">

          {customer.name

            ? customer.name
                .charAt(0)
                .toUpperCase()

            : "C"

          }

        </div>



        <div className="subscriber-name">

          <span className="section-label">
            SUBSCRIBER
          </span>


          <h2>
            {customer.name || "Customer"}
          </h2>

        </div>



        <div

          className={
            customer.is_active
              ? "status active"
              : "status inactive"
          }

        >

          <span className="status-dot">
          </span>


          {customer.is_active
            ? "ACTIVE"
            : "INACTIVE"}

        </div>


      </div>



      <div className="customer-info">


        <div className="info-item">

          <span>
            PHONE NUMBER
          </span>


          <strong>
            {customer.phone ||
              "Not available"}
          </strong>

        </div>



        <div className="info-item">

          <span>
            GYM
          </span>


          <strong>
            {customer.gym_name ||
              "Not available"}
          </strong>

        </div>


      </div>



      {!customer.is_active && (

        <div className="inactive-message">

          <strong>
            Subscription inactive
          </strong>


          <p>
            Bill entry is currently
            unavailable because this
            subscriber is not active.
          </p>

        </div>

      )}


    </section>

  );

}

export default SubscriberDetails;