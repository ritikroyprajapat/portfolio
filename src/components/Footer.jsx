import React from "react";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa6";
function Footer() {
  return (
    <>
      <hr />
      <footer className="py-12">
        <div className="max-w-screen-2xl container mx-auto px-4 md:px-20">
          <div className=" flex flex-col items-center justify-center">
            <div className="flex space-x-4">
             <a href="https://www.facebook.com/share/1DS4KLTXs6/"> <FaFacebook size={24} /></a>
            
              <a href="https://www.instagram.com/ritik_roy_prajapati/">  <FaInstagram size={24} /></a>
              <a href="https://www.linkedin.com/in/ritik-prajapat-94b8ba319/"><FaLinkedinIn size={24} /></a>
            </div>
            <div className="mt-8 border-t border-gray-700 pt-8 flex flex-col items-center">
              <p className="text-sm">
                &copy; Thank-You For Visit My Portfolio
              </p>
              <p className="text-sm">❤️Ritik</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
