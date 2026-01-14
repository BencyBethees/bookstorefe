import React from "react";
import Header from "./Header";

const PaymentSuccess = () => {
  return (
    <>
      <Header />
      <h1 className="text-center text-2xl text-green-600">Payment Success</h1>

      <div className="flex justify-center">
        <img
          src="https://i.pinimg.com/originals/90/13/f7/9013f7b5eb6db0f41f4fd51d989491e7.gif"
          alt=""
        />
      </div>
    </>
  );
};

export default PaymentSuccess;
