import React, { useContext, useEffect, useState } from "react";
import AdminHeader from "../components/AdminHeader";
import AdminSidebar from "../components/AdminSidebar";
import { toast } from "react-toastify";
import { getAllBooks, getAllUsers } from "../../services/allApi";
import { Card } from "react-bootstrap";
import { baseURL } from "../../services/baseURL";
import { authContext } from "../../context/authContext";


const AdminBooks = () => {
  const {token} = useContext(authContext)
  const [showBooks, setShowBooks] = useState(true);
  const [showUsers, setshowUsers] = useState(false);
  const [bookData, setBookData] = useState([]);
  const [userData, setUserData] = useState([]);

  useEffect(() => {
    getBookData();
    getUserData();
  }, []);
  const getBookData = async () => {
    try {
      // let token = localStorage.getItem("token");

      let header = {
        Authorization: `Bearer ${token}`,
      };
      let apiresponse = await getAllBooks(header, "");

      if (apiresponse.status == 200) {
        setBookData(apiresponse.data.bookData);
      } else {
        toast.error(apiresponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch the bookdata");
    }
  };

  const getUserData = async () => {
    try {
      // let token = localStorage.getItem("token");

      let header = {
        Authorization: `Bearer ${token}`,
      };
      let apiresponse = await getAllUsers(header);

      if (apiresponse.status == 200) {
        setUserData(apiresponse.data);
      } else {
        toast.error(apiresponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch the bookdata");
    }
  };
  return (
    <>
      <AdminHeader />
      <div className="grid grid-cols-[3fr_9fr]">
        <AdminSidebar />
        <div>
          <div className="text-center mt-20 gap-10">
            <button
              onClick={() => {
                setShowBooks(true);
                setshowUsers(false);
              }}
              className="border p-2 bg-gray-300 text-blue-900 me-10 hover:bg-blue-950 hover:text-white cursor-pointer rounded"
            >
              Books
            </button>
            <button
              onClick={() => {
                setShowBooks(false);
                setshowUsers(true);
              }}
              className="border p-2 bg-gray-300 text-blue-900 me-10  hover:bg-blue-950 hover:text-white cursor-pointer rounded"
            >
              Users
            </button>
          </div>

          {showBooks && (
            <div>
              {bookData?.length > 0 ? (
                <div className="grid grid-cols-4 mt-10 mx-2">
                  {bookData?.map((eachBook) => (
                    <Card style={{ width: "18rem" }}>
                      <Card.Img variant="top" src={eachBook.imgURL} alt="" />
                      <Card.Body>
                        <Card.Title>{eachBook.title}</Card.Title>
                      </Card.Body>
                    </Card>
                  ))}
                </div>
              ) : (
                <h1>No Books Added</h1>
              )}
            </div>
          )}

          {showUsers && (
            <div className="grid grid-cols-3">
              {userData?.length > 0 ? (
                <div>
                  {userData?.map((eachUser) => (
                    <div className="border bg-amber-300 ">
                      <div>
                        <img
                          src={`${baseURL}/uploads/${eachUser.proPic}`}
                          alt=""
                        />
                      </div>
                      <h1>Name: {eachUser.userName}</h1>
                      <h1>Email: {eachUser.email}</h1>
                      <h1>Bio: {eachUser.bio}</h1>
                    </div>
                  ))}
                </div>
              ) : (
                <h1>No Users Found</h1>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default AdminBooks;
