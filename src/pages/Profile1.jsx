import React, { useContext, useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { Container } from "react-bootstrap";
import { toast } from "react-toastify";
import { addBook, getUserDetails } from "../services/allApi";
import EditProfile from "../components/EditProfile";
import { authContext } from "../context/authContext";


// import { FaFilePen } from "react-icons/fa6";

const Profile1 = () => {
    const { token } = useContext(authContext);
  
  const [email, setEmail] = useState("");
  const [sellBookFlag, setSellBookFlag] = useState(true);
  const [BookStatusFlag, setBookStatusFlag] = useState(false);
  const [purchaseTag, setpurchaseTag] = useState(false);
  const [userDetails, setUserDetails] = useState({});
  const [preview, setPreview] = useState(
    "https://i.pinimg.com/564x/e8/ee/07/e8ee0728e1ba12edd484c111c1f492f2.jpg"
  );

  const [previewArray, setPreviewArray] = useState([]);
  const [bookData, setBookData] = useState({
    title: "",
    author: "",
    noOfPages: 0,
    imgURL: "",
    price: 0,
    discountPrice: 0,
    abstract: "",
    publisher: "",
    language: "",
    ISBN: 0,
    category: "",
    uploadedImages: [],
  });

  const onImgClick = (e) => {


    console.log(e.target.files[0]);

    setBookData({
      ...bookData,
      uploadedImages: [...bookData.uploadedImages, e.target.files[0]],
    });

    let imgURL = URL.createObjectURL(e.target.files[0]);
    console.log(imgURL);
    setPreview(imgURL);
    setPreviewArray([...previewArray, imgURL]);
  };

  useEffect(() => {
    getUserData();
  }, []);
  const onAddClick = async () => {
    try {

      // let token = localStorage.getItem("token");
      let headers = {
        //file uploading undell content type multipart formdata ayyakanm
        //multipart formdata is a way for a web form to snd files and other information to the server
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
      };

      //formdata is used to encode the file uploading ,if the request haas file uploading we must pass the request body as foemdata

      let reqBody = new FormData();

      for (let key in bookData) {
        if (key != "uploadedImages") {
          reqBody.append(key, bookData[key]);
        } else {
          bookData.uploadedImages.forEach((eachFiles) => {
            reqBody.append("uploadedImages", eachFiles);
          });
        }
      }

      let apiresponse = await addBook(reqBody, headers);
      console.log(apiresponse);
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  const getUserData = async () => {
    try {
      // let token = localStorage.getItem("token");

      let header = {
        Authorization: `Bearer ${token}`,
      };

      let apiresponse = await getUserDetails(header);

      if (apiresponse.status == 200) {
        setUserDetails(apiresponse.data);
      } else {
        toast.error(apiresponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("something went wrong while fetching the data");
    }
  };

  return (
    <>
      <Header />
      <div className=" w-full h-56 bg-blue-950 relative">
        <div
          className="rounded-full w-52 h-52 left-[15%] bottom-0 transform -translate-x-1/2 translate-y-1/2 flex items-center justify-center 
                        text-black text-5xl bg-amber-100  absolute font-bold border-8 border-white"
        >
          B
        </div>
      </div>
      <div className="w-full h-96 ">
        <Container className="flex justify-between items-center ms-52 me-52  mt-40">
          <Typography variant="h4" color="black" fontWeight={400}>
            Bency Bethees
          </Typography>
          {/* <Typography>
            <Button variant="outlined" color="primary"  hover:bg-blue-600>Edit</Button>
          </Typography> */}

          <EditProfile userDetails={userDetails} />
        </Container>
        <Typography className="container mx-auto" variant="h6" mt={8}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed quidem
          voluptas eligendi similique ducimus temporibus nesciunt ipsa delectus.
          Quos harum officia adipisci aspernatur numquam! Totam quas corrupti
          quidem facilis sunt?
        </Typography>
      </div>

      <div className="flex justify-center">
        <button
          className="border rounded-2xl p-2 m-2"
          onClick={() => {
            setSellBookFlag(true);
            setBookStatusFlag(false);
            setpurchaseTag(false);
          }}
        >
          Sell Book
        </button>
        <button
          className="border rounded-2xl p-2 m-2"
          onClick={() => {
            setSellBookFlag(false);
            setBookStatusFlag(true);
            setpurchaseTag(false);
          }}
        >
          Book Status
        </button>
        <button
          className="border rounded-2xl p-2 m-2"
          onClick={() => {
            setSellBookFlag(false);
            setBookStatusFlag(false);
            setpurchaseTag(true);
          }}
        >
          Purchase History
        </button>
      </div>
      {sellBookFlag && (
        <div className="w-full h-96 container mx-25">
          <Typography variant="h4" textAlign={"center"}>
            Book Details
          </Typography>

          <div className="flex ">
            <div className="flex-2">
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, title: e.target.value })
                }
                type="text"
                name=""
                id=""
                placeholder="Title"
              />{" "}
              <br />
              <br />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, author: e.target.value })
                }
                type="text"
                name=""
                id=""
                placeholder="Author"
              />{" "}
              <br />
              <br />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, noOfPages: e.target.value })
                }
                type="text"
                name=""
                id=""
                placeholder="Number Of Pages"
              />{" "}
              <br />
              <br />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, imgURL: e.target.value })
                }
                type="text"
                name=""
                id=""
                placeholder="Image URL"
              />{" "}
              <br />
              <br />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, price: e.target.value })
                }
                type="text"
                name=""
                id=""
                placeholder="Price"
              />{" "}
              <br />
              <br />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, discountPrice: e.target.value })
                }
                type="text"
                name=""
                id=""
                placeholder="Discount Price"
              />{" "}
              <br />
              <br />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, abstract: e.target.value })
                }
                type="text"
                name=""
                id=""
                placeholder="Abstract"
              />{" "}
              <br />
              <br />
            </div>
            <div>
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, publisher: e.target.value })
                }
                type="text"
                name=""
                id=""
                placeholder="Publisher"
              />{" "}
              <br />
              <br />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, language: e.target.value })
                }
                type="text"
                name=""
                id=""
                placeholder="Language"
              />{" "}
              <br />
              <br />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, ISBN: e.target.value })
                }
                type="text"
                name=""
                id=""
                placeholder="ISBN"
              />{" "}
              <br />
              <br />
              <input
                onChange={(e) =>
                  setBookData({ ...bookData, category: e.target.value })
                }
                type="text"
                name=""
                id=""
                placeholder="Category"
              />{" "}
              <br />
              <br />
              <label htmlFor="imgUpload">
                <input
                  onChange={(e) => onImgClick(e)}
                  className="hidden"
                  type="file"
                  name=""
                  id="imgUpload"
                />
                <img className="w-20" src={preview} alt="" />
              </label>
              {previewArray.length > 0 && (
                <div>
                  {previewArray.map((eachPreview) => (
                    <img className="w-20" src={eachPreview} alt="" />
                  ))}
                  {previewArray.length < 3 && (
                    <label htmlFor="plus">
                      <input
                        onChange={(e) => onImgClick(e)}
                        className="hidden"
                        type="file"
                        name=""
                        id="plus"
                      />
                      <img
                        className="w-20"
                        src="https://www.pngall.com/wp-content/uploads/15/Plus-PNG-Image.png"
                        alt=""
                      />
                    </label>
                  )}
                </div>
              )}{" "}
              <br />
              <br />
              <button onClick={onAddClick} className="btn btn-success">
                Add
              </button>
            </div>
          </div>
        </div>
      )}
      {BookStatusFlag && <div> Book Status</div>}
      {purchaseTag && <div> Purchase History</div>}
      <Footer />
    </>
  );
};

export default Profile1;
