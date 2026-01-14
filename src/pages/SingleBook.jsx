import React, { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { buyBook, getSingleBook } from "../services/allApi";
import {
  Button,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from "flowbite-react";
import { baseURL } from "../services/baseURL";
import { authContext } from "../context/authContext";
import { loadStripe } from "@stripe/stripe-js";
import { toast } from "react-toastify";

const SingleBook = () => {
  const { token } = useContext(authContext);
  const [openModal, setOpenModal] = useState(false);

  const [bookData, setBookData] = useState({});

  let { id } = useParams();
  console.log(id);

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    try {
      // let token = localStorage.getItem("token");

      let header = {
        Authorization: `Bearer ${token}`,
      };

      let apiresponse = await getSingleBook(id, header);
      if (apiresponse.status == 200) {
        console.log(apiresponse.data);
        setBookData(apiresponse.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const onBuyClick = async () => {
    try {
      const stripe = await loadStripe(
        "pk_test_51Sp5LwDkdjdNbTf6KTFykGTUM2dLdrCsDqz4b0QjyqySXvl46BK0BMJ5a4F6CKqLRdEGIW0nhZYzre74F1uyJoRy00MH1hws4f"
      );
      let reqBody = {
        bookId: bookData._id,
        bookName: bookData.title,
        bookDesc: bookData.abstract,
        bookImage: bookData.imgURL,
        sellerMail: bookData.userMail,
        price: bookData.price,
        discountPrice: bookData.discountPrice,
      };

      let header = {
        Authorization: `Bearer ${token}`,
      };
      let apiresponse = await buyBook(reqBody, header);

      if (apiresponse.status == 200) {
        let session = apiresponse.data.session;
        window.location.href = session.url;
      } else {
        toast.error(apiresponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong while doing the payment");
    }
  };
  return (
    <>
      <Header />
      <div className="container">
        {/* card */}
        <div className=" border p-6 flex justify-around mt-10">
          <img src={bookData?.imgURL} alt=" image" />
          <div>
            <div className="text-center">
              <h1>{bookData?.title}</h1>
            </div>

            <div className="flex gap-5">
              <p>
                <span className="font-bold">Author: </span>
                {bookData?.author}
              </p>
              <p>
                <span className="font-bold">Publisher: </span>
                {bookData?.publisher}
              </p>
            </div>
            <div className="flex gap-5">
              <p>Price:{bookData?.price}</p>
              <p>DiscountPrice:{bookData?.discountPrice}</p>
            </div>

            <div className="flex gap-5">
              <p>Lang:{bookData?.language}</p>
              <p>Category:{bookData?.category}</p>
            </div>

            <div className="flex gap-5">
              <p>ISBN:{bookData?.ISBN}</p>
              <p>NoOfPages:{bookData?.noOfPages}</p>
            </div>
          </div>

          <div>
            <button
              onClick={() => setOpenModal(true)}
              className="bg-green-700 p-2 border-2"
            >
              More Images
            </button>

            <Modal show={openModal} onClose={() => setOpenModal(false)}>
              <ModalHeader className="bg-emerald-200 ">
                Uploaded Images
              </ModalHeader>
              <ModalBody className="bg-amber-100">
                <div className="space-y-6 flex justify-around">
                  {bookData?.uploadedImages?.map((eachImage) => (
                    <img
                      className="w-25"
                      src={`${baseURL}/uploads/${eachImage}`}
                      alt=""
                    />
                  ))}
                </div>
              </ModalBody>
              <ModalFooter>
                <Button onClick={() => setOpenModal(false)}>I accept</Button>
                <Button
                  className="p-8 bg-amber-300"
                  color="alternative"
                  onClick={() => setOpenModal(false)}
                >
                  Close Button
                </Button>
              </ModalFooter>
            </Modal>

            <h4 className="p-3">{bookData?.abstract}</h4>
            <div className="flex justify-around gap-4">
              <Link className="bg-blue-700 p-2 text-amber-50" to={"/books"}>
                Go Back
              </Link>
              <button onClick={onBuyClick} className="bg-green-700 p-2">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default SingleBook;
