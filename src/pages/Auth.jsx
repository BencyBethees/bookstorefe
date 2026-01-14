import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { googleLoginApi, loginUser, registerUser } from "../services/allApi";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import { authContext } from "../context/authContext";

const Authentication = ({ insideRegister }) => {
  const navigate = useNavigate();

  const { saveToken } = useContext(authContext);
  const [userData, setUserData] = useState({
    userName: "",
    email: "",
    password: "",
  });

  const onRegisterClick = async () => {
    try {
      if (
        userData.userName == "" ||
        userData.email == "" ||
        userData.password == ""
      ) {
        toast.error("please fill the form");
      } else {
        let apiresponse = await registerUser(userData);
        if (apiresponse.status == 201) {
          toast.success("successfully registered");
          // navigate("/login");
        } else {
          toast.error(apiresponse.response.data.message);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  const onLoginClick = async () => {
    try {
      let reqBody = {
        email: userData.email,
        password: userData.password,
      };

      let apiresponse = await loginUser(reqBody);
      console.log(apiresponse);

      if (apiresponse.status == 200) {
        toast.success("login success");
        saveToken(apiresponse.data.token);
        // localStorage.setItem("token", apiresponse.data.token);

        if (apiresponse.data.existingUser.userType == "admin") {
          navigate("/admin-home");
        } else {
          navigate("/");
        }
      } else {
        toast.error(apiresponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const decodeFn = async (credentials) => {
    console.log(credentials);

    let decodeData = jwtDecode(credentials.credential);
    console.log(decodeData);

    let payLoad = {
      userName: decodeData.name,
      email: decodeData.email,
      proPic: decodeData.picture,
    };

    let apiresponse = await googleLoginApi(payLoad);
    console.log(apiresponse);

    if (apiresponse.status == 200 || apiresponse.status == 201) {
      toast.success(apiresponse.data.message);
      // localStorage.setItem("token", apiresponse.data.token);

      saveToken(apiresponse.data.token);

      navigate("/");
    } else {
      toast.error(apiresponse.response.data.message);
    }
  };

  return (
    <div
      style={{
        backgroundImage:
          "url('https://img.freepik.com/free-photo/still-life-sant-jordi-day-books-roses_23-2151197530.jpg?semt=ais_hybrid&w=740&q=80')",
      }}
      className="h-auto w-full bg-cover bg-center flex justify-center  bg-gray-100"
    >
      <div>
        <div style={{ textAlign: "center" }}>
          <h2 className="text-center p-2 text-black font-bold">BOOK STORE</h2>
        </div>

        <div className="bg-black p-6 rounded-lg mt-2  w-89 h-auto">
          {/* Heading */}
          <div className=" font-extrabold text-amber-50 rounded-full">
            <img
              src="https://t3.ftcdn.net/jpg/15/14/14/90/360_F_1514149010_dYCBJVMXi2Nlz2Z4k4e3izKBejcRuvVU.jpg"
              alt=""
            />
          </div>
          <h2 className="text-xl text-white mb-4 text-center">
            {insideRegister ? " register" : "login"}
          </h2>
          {insideRegister && (
            <input
              onChange={(e) =>
                setUserData({ ...userData, userName: e.target.value })
              }
              type="text"
              placeholder="userName"
              className="w-full border p-2 rounded text-black bg-white mt-3 mb-3"
            />
          )}
          <input
            onChange={(e) =>
              setUserData({ ...userData, email: e.target.value })
            }
            type="email"
            placeholder="Email Id"
            className="w-full border p-2 rounded text-black bg-white"
          />{" "}
          <br />
          <br />
          <input
            onChange={(e) =>
              setUserData({ ...userData, password: e.target.value })
            }
            type="password"
            placeholder="password"
            className="w-full border p-2 rounded  text-black bg-white"
          />{" "}
          <br />
          <br />
          <div className="flex justify-center gap-1 ">
            <p className="text-yellow-500 font-thin fill-amber-900 text-xs ms-2 me-2">
              *Never share your password with others
            </p>

            <Link className="text-xs text-white">Forget Password</Link>
          </div>
          {insideRegister ? (
            <button
              onClick={onRegisterClick}
              className="bg-green-800 text-white w-full p-2 rounded"
            >
              register
            </button>
          ) : (
            <button
              onClick={onLoginClick}
              className="bg-green-800 text-white w-full p-2 rounded"
            >
              Login
            </button>
          )}
          <p style={{ textAlign: "center" }} className="text-white mt-1.5 ">
            ------------------or--------------------
          </p>
          <GoogleLogin
            onSuccess={(credentialResponse) => {
              decodeFn(credentialResponse);
              console.log(credentialResponse);
            }}
            onError={() => {
              console.log("Login Failed");
            }}
          />
          ;
          <Link to={insideRegister ? "/login" : "/register"}>
            {insideRegister
              ? "already an existing user ? login "
              : "are you a new user ? register"}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Authentication;
