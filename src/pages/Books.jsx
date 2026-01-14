import React, { useContext, useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { getAllBooks } from "../services/allApi";
import { toast } from "react-toastify";
import Card from "react-bootstrap/Card";
import { Link } from "react-router-dom";
import { authContext } from "../context/authContext";

const Books = () => {
  const { token } = useContext(authContext);

  console.log(token);

  const [isLoggedIn, setLoggedIn] = useState(false);
  const [allCategories, setAllCategories] = useState([]);
  const [bookData, setBookData] = useState([]);
  const [duplicateBookData, setDuplicateBookData] = useState([]);
  const [searchKey, setSearchKey] = useState("");
  useEffect(() => {
    // let token = localStorage.getItem("token");
    if (token) {
      setLoggedIn(true);
      getBookData();
    }
  }, [searchKey]);

  const getBookData = async () => {
    try {
      // let token = localStorage.getItem("token");

      let header = {
        Authorization: `Bearer ${token}`,
      };
      let apiresponse = await getAllBooks(header, searchKey);
      console.log(apiresponse);

      if (apiresponse.status == 200) {
        setBookData(apiresponse.data.bookData);
        setDuplicateBookData(apiresponse.data.bookData);

        let category = [];
        apiresponse.data.bookData.forEach((eachBook) => {
          if (!category.includes(eachBook.category)) {
            category.push(eachBook.category);
          }
        });

        setAllCategories(category);
        console.log(category);
      } else {
        toast.error(apiresponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const filterByCategory = (category) => {
    let filterdBooks = duplicateBookData.filter(
      (eachBook) => eachBook.category == category
    );
    console.log(filterdBooks);
    setBookData(filterdBooks);
  };
  return (
    <>
      <Header />
      {isLoggedIn ? (
        <>
          <h2 className="text-center font-bold m-3">Collections</h2>
          <div className="text-center">
            <input
              onChange={(e) => setSearchKey(e.target.value)}
              className="bg-white border-b-black w-lvh p-2 align-middle "
              type="text"
              name=""
              id=""
              placeholder="Search By Title"
            />
            <button className="btn btn-primary">Search</button>
          </div>

          <div className="container mt-30 ">
            <h4>Filters</h4>
            <div onClick={getBookData}>
              <input type="radio" name="category" id="inp" />
              <label htmlFor="inp">All</label>
            </div>
            <div className="space-y-3">
              {allCategories.map((eachCategory, index) => (
                <div onClick={() => filterByCategory(eachCategory)}>
                  <label htmlFor={index}>{eachCategory}</label>
                  <input
                    className="me-3"
                    type="radio"
                    name="category"
                    id={index}
                  />
                </div>
              ))}
            </div>

            {/* <div className="mt-4">
              <input type="radio" name="" id="" />
            </div> */}
          </div>
          {bookData?.length > 0 ? (
            <div>
              {bookData.map((eachBook) => (
                <Card style={{ width: "18rem" }}>
                  <Card.Img variant="top" src={eachBook.imgURL} alt="" />
                  <Card.Body>
                    <Card.Title>{eachBook.title}</Card.Title>
                  </Card.Body>
                  <Link
                    to={`/view/${eachBook._id}/book`}
                    className="bg-blue-500 text-white font-bold p-1"
                  >
                    View More
                  </Link>
                </Card>
              ))}
            </div>
          ) : (
            <div>No Found</div>
          )}
        </>
      ) : (
        <div className="text-center font-extrabold flex">
          <img
            src="https://assets-v2.lottiefiles.com/a/7635dd88-116a-11ee-b318-ffcf40e06a51/3b8KwGTSsy.gif"
            alt=""
          />
          <h2>
            Please <span className="text-center text-red-600">login</span> to
            access all books
          </h2>
        </div>
      )}
      <Footer />
    </>
  );
};

export default Books;
