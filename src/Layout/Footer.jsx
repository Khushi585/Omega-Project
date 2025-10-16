import React from "react";
import {
    FaFacebookF,
    FaTwitter,
    FaYoutube,
    FaLinkedinIn,
} from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
    return (
        <footer className="footer-section text-white">
            <div className="footer-top py-2 px-3 px-md-5 text-center text-md-left">
                <p className="contact-info mb-0">
                    Sales: 407-815-4443 &nbsp;&bull;&nbsp; HQ Office: 407-323-9400 &nbsp;&bull;&nbsp; Service: 813-906-6342
                    <br />
                    info@omegamedicalimaging.com
                    <br />
                    service@omegamedicalimaging.com
                </p>
            </div>

            <div className="footer-bottom d-flex flex-column flex-md-row align-items-center justify-content-end px-3 px-md-5 py-3">
                <div className="footer-links mb-3 mb-md-0">
                    <a href="#home" className="footer-link">
                        Home
                    </a>
                    <a href="#privacy" className="footer-link">
                        Privacy Policy
                    </a>
                    <a href="#certifications" className="footer-link">
                        Certifications
                    </a>
                </div>


            </div>

            <div className="footer-copy py-2 px-3 px-md-5">
                <div className="footer-social d-flex justify-content-between align-items-center">
                    <div>
                        <small>&copy; 2023 Omega Medical Imaging, LLC. All Rights Reserved.</small>
                    </div>

                    <div className="d-flex gap-3">
                        <a href="#facebook" className="social-icon" aria-label="Facebook"><FaFacebookF /></a>
                        <a href="#twitter" className="social-icon" aria-label="Twitter"><FaTwitter /></a>
                        <a href="#youtube" className="social-icon" aria-label="YouTube"><FaYoutube /></a>
                        <a href="#linkedin" className="social-icon" aria-label="LinkedIn"><FaLinkedinIn /></a>
                    </div>
                </div>
            </div>

        </footer >
    );
};

export default Footer;