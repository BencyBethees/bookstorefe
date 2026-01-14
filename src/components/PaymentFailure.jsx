import React from "react";
import Header from "./Header";

const PaymentFailure = () => {
  return (
    <>
      <Header />
      <h1 className="text-center text-2xl text-green-600">Payment Failed</h1>

      <div className="flex justify-center">
        <img
          src="https://i0.wp.com/nrifuture.com/wp-content/uploads/2022/05/comp_3.gif?fit=800%2C600&ssl=1"
          alt=""
        />
      </div>
    </>
  );
};

export default PaymentFailure;
