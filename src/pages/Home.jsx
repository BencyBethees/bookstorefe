import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import Card from "react-bootstrap/Card";
import ListGroup from "react-bootstrap/ListGroup";
import { toast } from "react-toastify";
import { getLimitedBooks } from "../services/allApi";

const Home = () => {
  const [bookData, setBookData] = useState([]);
  useEffect(() => {
    getBookData();
  }, []);

  const getBookData = async () => {
    try {
      let apiresponse = await getLimitedBooks();

      if (apiresponse.status == 200) {
        setBookData(apiresponse.data.limitedData);
      } else {
        toast.error(apiresponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("something went wrong while getting bookdata");
    }
  };
  return (
    <>
      <Header />
      <div
        className=" bg-fixed bg-center bg-cover"
        style={{
          backgroundImage:
            'url("https://thumbs.dreamstime.com/b/open-book-classic-library-lies-table-beautiful-surrounded-towering-bookshelves-filled-bound-volumes-scene-348561883.jpg")',
        }}
      >
        <div className="backdrop-brightness-50 text-white p-10 text-center ">
          <h1 className="text-8xl  mb-4 text-center pt-42">Wonderful Gifts</h1>
          <p className="text-center ms-45 text-lg w-2/3">
            Give your family and friends a book
          </p>

          <div className="relative w-100 mt-5">
            <input
              className="mt-5 border p-2 rounded-2xl text-black bg-white hover:text-black w-3xl"
              type="text"
              name=""
              id=""
              placeholder="search books"
            />
            <FontAwesomeIcon
              className="absolute right-60 top-17.5 -translate-y-2 text-blue-800"
              icon={faMagnifyingGlass}
            />
          </div>
        </div>
      </div>

      <div className="text-center mt-4">
        <h5>NEW ARRIVALS</h5>
        <h4>Explore Our Latest Collection</h4>
      </div>
      {bookData?.length > 0 && (
        <div className="grid grid-cols-[1fr_1fr_1fr_1fr]">
          {bookData?.map((eachBook) => (
            <div className="flex mt-10">
              <div className="w-60 h-80 bg-amber-50 shadow-lg ">
                <img src={eachBook.imgURL} alt="" />
                <div>
                  <h2 className="text-2xl font-bold mb-2">{eachBook.title}</h2>
                  <p>{eachBook.author}</p>
                  <p>{eachBook.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <button
        style={{ marginLeft: "570px",marginTop: "40px"}}
        className="text-center justify-center bg-blue-900 text-white p-2 "
      >
        Explore More
      </button>

      <div className="flex justify-center p-40 ">
        <div>
          <h5 className="text-center">FEATURED AUTHORS</h5>
          <h4 className="text-center">Captivates with every word</h4>

          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nesciunt
            fuga nostrum illum distinctio eum quidem recusandae soluta aliquam
            laboriosam odit quas, n <br />
            am molestias fugiat culpa rem nulla iste? Modi, molestias. Lorem
            ipsum dolor si <br />t amet, consectetur adipisicing elit. Sunt
            earum possimus accusantium necessitatibus id neque soluta quibusdam
            explicabo laborum? Deserunt vel quia voluptates dicta incidunt illo
            fuga pariatur sequi error.
          </p>

          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nesciunt
            fuga nostrum illum distinctio eum quidem recusandae soluta aliquam
            laboriosam odit quas, na <br />m molestias fugiat culpa rem nulla
            iste? Modi, molestias. Lorem ipsum dolor sit amet, consectetur
            adipisicing elit. Sunt earum possimus accusantium necessitatibus id
            neque soluta quibusdam explicabo laborum? Deserunt vel quia
            voluptates dicta incidunt illo fuga pariatur sequi error.
          </p>
        </div>

        <div>
          <img
            className="max-w-90 "
            src="https://thumbs.dreamstime.com/b/portrait-male-african-american-professional-possibly-business-executive-corporate-ceo-finance-attorney-lawyer-sales-stylish-155546880.jpg"
            alt=""
          />
        </div>
      </div>

      <div>
        <h5 className="text-center">TESTIMONIALS</h5>
        <h4 className="text-center">See What Others Are Saying</h4>
        <div className="flex justify-center ">
          <img
            className="w-40 h-40 rounded-full object-cover"
            src="https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
            alt=""
          />
        </div>
        <h5 className="text-center">Treesa Joseph</h5>

        <p className="text-center ms-10 me-10">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Labore
          perspiciatis porro eveniet. Optio necessitatibus provident autem, quam
          qui, dicta molestiae quis quia deleniti aliquam magnam temporibus
          mollitia ex repellendus! Dicta. Lorem ipsum dolor sit amet consectetur
          adipisicing elit. Consequuntur, deserunt optio eum dolorum iure
          consectetur quia facilis porro modi placeat ea quis explicabo maxime
          voluptatum unde animi nemo aperiam quos!
        </p>
      </div>

      <Footer />
    </>
  );
};

export default Home;
