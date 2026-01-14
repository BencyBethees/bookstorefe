import React, { useContext, useEffect, useState } from "react";
import AdminHeader from "../components/AdminHeader";
import AdminSidebar from "../components/AdminSidebar";
import { getUserDetails, updateProfile } from "../../services/allApi";
import { toast } from "react-toastify";
import { authContext } from "../../context/authContext";


const AdminSettinggs = () => {
  const {token}=useContext(authContext)
  const [preview, setPreview] = useState(
    "https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg?semt=ais_hybrid&w=740&q=80"
  );
  const [userData, setUserData] = useState({
    userName: "",
    password: "",
    confirmPassword: "",
    proPic: "",
  });

  useEffect(() => {
    getUserData();
  }, []);
  const getUserData = async () => {
    try {
      // let token = localStorage.getItem("token");
      let header = {
        Authorization: `Bearer ${token}`,
      };

      let apiresponse = await getUserDetails(header);
      console.log(apiresponse);
      setUserData(apiresponse.data);
    } catch (error) {
      console.log(error);
      toast.error("something went wrong while fetching user details");
    }
  };

  const onImageChange = (e) => {
    setPreview(URL.createObjectURL(e.target.files[0]));
    setUserData({ ...userData, proPic: e.target.files[0] });
  };

  const onResetClick = () => {
    setUserData({
      userName: "",
      password: "",
      confirmPassword: "",
      proPic: "",
    });
    setPreview(
      "https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg?semt=ais_hybrid&w=740&q=80"
    );
  };
  const onSubmitClick = async () => {
    try {
      if (
        userData.userName == "" ||
        userData.password == "" ||
        userData.confirmPassword == "" ||
        userData.proPic == ""
      ) {
        toast.error("please fill the form");
      } else {
        if (userData.password == userData.confirmPassword) {
          //proceed with api call

          let reqBody = new FormData();

          for (let key in userData) {
            reqBody.append(key, userData[key]);
          }

          let token = localStorage.getItem("token");

          let header = {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          };

          let apiresponse = await updateProfile(userData._id, reqBody, header);
          // console.log(apiresponse);

          if (apiresponse.status == 200) {
            toast.success("successfully updated profile");
          } else {
            toast.error(apiresponse.response.data.message);
          }
        } else {
          toast.error("password and confirm password must be same");
        }
      }
    } catch (error) {
      console.log(error);
      toast.error("something went wrong while updating profile");
    }
  };
  return (
    <>
      <AdminHeader />
      <div className="grid grid-cols-[3fr_9fr]">
        <AdminSidebar />
        <div>
          <h1 className="ms-90">Settings</h1>
          <div className="grid grid-cols-2">
            <div>
              <p className="text-black">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                Laudantium similique maxime ipsam assumenda consequuntur dolores
                reprehenderit, odio iure deserunt minima necessitatibus. Animi
                aut, error voluptatibus explicabo quod optio repudiandae eum?
              </p>

              <p>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                Laudantium similique maxime ipsam assumenda consequuntur dolores
                reprehenderit, odio iure deserunt minima necessitatibus. Animi
                aut, error voluptatibus explicabo quod optio repudiandae eum?
              </p>
            </div>
            <div className="bg-gray-600 w-100 p-10">
              <div>
                <label htmlFor="pic">
                  <img className="w-30 m-4" src={preview} alt="" />
                  <input
                    onChange={(e) => onImageChange(e)}
                    type="file"
                    name="pic"
                    id="pic"
                  />
                </label>
                <input
                  value={userData?.userName}
                  onChange={(e) =>
                    setUserData({ ...userData, userName: e.target.value })
                  }
                  type="text"
                  name=""
                  id=""
                  placeholder="User Name"
                />{" "}
                <br />
                <br />
                <input
                  value={userData?.password}
                  onChange={(e) =>
                    setUserData({ ...userData, password: e.target.value })
                  }
                  type="text"
                  name=""
                  id=""
                  placeholder="Password"
                />{" "}
                <br />
                <br />
                <input
                  value={userData.confirmPassword}
                  onChange={(e) =>
                    setUserData({
                      ...userData,
                      confirmPassword: e.target.value,
                    })
                  }
                  type="text"
                  name=""
                  id=""
                  placeholder="Confirm Password"
                />
                <br />
                <br />
                <div className="flex gap-3.5">
                  <button
                    onClick={onResetClick}
                    className="bg-orange-500 text-white p-3"
                  >
                    Reset
                  </button>
                  <button
                    onClick={onSubmitClick}
                    className="bg-green-600 text-white p-3"
                  >
                    Submit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div></div>
      </div>
    </>
  );
};

export default AdminSettinggs;
