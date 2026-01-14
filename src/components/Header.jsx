import React, { useContext, useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import { faFacebook } from "@fortawesome/free-brands-svg-icons/faFacebook";
import { faXTwitter } from "@fortawesome/free-brands-svg-icons/faXTwitter";
import { faUser } from "@fortawesome/free-regular-svg-icons";
import { Link, useNavigate } from "react-router-dom";
import { Dropdown, DropdownItem } from "flowbite-react";
import { authContext } from "../context/authContext";

const Header = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navigate = useNavigate();

  const { removeToken } = useContext(authContext);

  useEffect(() => {
    let token = localStorage.getItem("token");
    if (token) {
      setIsLoggedIn(true);
    }
  }, []);

  const onLogoutClick = () => {
    // localStorage.clear();

    removeToken();
    navigate("/");
  };
  return (
    <>
      <div className="flex justify-between items-center">
        <img
          className="w-10"
          src="https://www.shutterstock.com/image-vector/book-silhouette-illustration-vector-art-600nw-2501989367.jpg"
          alt=""
        />
        <h1 className="text-3xl font-bold ms-35">BOOK STORE</h1>

        <div className="flex items-center">
          <span className="me-4 ">
            <FontAwesomeIcon icon={faInstagram} />{" "}
          </span>
          <span className="me-4">
            <FontAwesomeIcon icon={faXTwitter} />
          </span>
          <span className="me-4">
            <FontAwesomeIcon icon={faFacebook} />
          </span>
          {isLoggedIn ? (
            <span>
              <Dropdown
                className="text-black"
                label={
                  <div>
                    <img
                      className="w-10"
                      src="https://png.pngtree.com/png-vector/20190223/ourmid/pngtree-profile-glyph-black-icon-png-image_691589.jpg"
                      alt=""
                    />
                  </div>
                }
                dismissOnClick={false}
              >
                <div>
                  <Link to={"/profile"}>Profile</Link>
                </div>
                <div>
                  <button className="cursor-pointer" onClick={onLogoutClick}>
                    Logout
                  </button>
                </div>
              </Dropdown>
            </span>
          ) : (
            <Link
              to="/login"
              style={{ textDecoration: "none" }}
              className="text-black no-underline decoration-none decoration-transparent hover:no-underline"
            >
              <button className="border me-2 p-3 rounded-2xl font-bold hover:bg-black hover:text-white">
                <FontAwesomeIcon icon={faUser} /> Login
              </button>
            </Link>
          )}
        </div>
      </div>
      <div
        id="list"
        className="w-full bg-blue-950 h-10 p-2 text-center flex justify-center gap-4"
      >
        <Link
          to="/"
          className="text-white no-underline decoration-none decoration-transparent hover:no-underline"
          style={{ textDecoration: "none" }}
        >
          Home
        </Link>

        <Link
          to="/books"
          style={{ textDecoration: "none" }}
          className="text-white no-underline decoration-none decoration-transparent hover:no-underline"
        >
          Books
        </Link>

        <Link
          style={{ textDecoration: "none" }}
          to="/careers"
          className="text-white no-underline decoration-none decoration-transparent hover:no-underline"
        >
          Career
        </Link>

        <Link
          style={{ textDecoration: "none" }}
          to="/contact"
          className="text-white no-underline decoration-none decoration-transparent hover:no-underline"
        >
          Contact
        </Link>
      </div>
    </>
  );
};

export default Header;
