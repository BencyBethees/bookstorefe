import { faFacebook, faInstagram } from "@fortawesome/free-brands-svg-icons";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons/faLinkedin";
import { faXTwitter } from "@fortawesome/free-brands-svg-icons/faXTwitter";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons/faArrowRight";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

const Footer = () => {
  return (
 <>
    <div className="bg-blue-950 text-amber-50 py-8 px-6">
      <div className="flex justify-between gap-2">
        <div>
          <h2>ABOUT US</h2>
          <p>
            Lorem ipsum dolor sit amet,
            <br /> consectetur adipisicing elit. Cupiditate <br />
            dolorem veniam deserunt quisquam ad <br /> hic maxime dicta ipsum
            nemo <br />
            itaque necessitatibus quas nobis, <br /> illum voluptate, pariatur
            recusandae alias harum!
          </p>
        </div>

        <div>
          <h2>NEWSLETTER</h2>
          <p>Stay updated with our latest trends</p>

          <div className="flex">
            <input
              type="email"
              placeholder="Email ID"
              className="p-3  bg-amber-50 text-black "
            />
            <button className="bg-yellow-400 px-2.5 flex items-center justify-center">
              <FontAwesomeIcon icon={faArrowRight} className="text-black " />
            </button>
          </div>
        </div>

        <div>
          <h2>FOLLOW US</h2>
          <p>Let us be social</p>

          <div className="flex gap-4">
            <FontAwesomeIcon icon={faInstagram} />
            <FontAwesomeIcon icon={faXTwitter} />
            <FontAwesomeIcon icon={faFacebook} />
            <FontAwesomeIcon icon={faLinkedin} />
          </div>
        </div>
      </div>
    
    </div>
     <div className="text-center text-white  w-full p-4 bg-black">
        Copyright © 2023 All rights reserved | This website is made with
        <span className="text-yellow-300"> ❤ </span>
        Amiya kiran
      </div>
 </>
  );
};

export default Footer;
