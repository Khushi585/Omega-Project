import React, { useEffect, useState } from 'react';
import './Navbar.css';
import logoImage from '../assets/logo.png';

const Navbar = () => {
    const [sticky, setSticky] = useState(false);
    const [mobileMenu, setMobileMenu] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 64) {
                setSticky(true);
            } else {
                setSticky(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <div className={`top-bar${sticky ? ' hide' : ''}`}>
                
            </div>
            <nav className={`navbar${sticky ? ' sticky' : ''}`}>
                <div className="navbar-logo">
                    <img src={logoImage} alt="Logo" />
                </div>

                <div
                    className={`hamburger${mobileMenu ? ' active' : ''}`}
                    onClick={() => setMobileMenu(!mobileMenu)}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </div>

                <ul className={`navbar-links${mobileMenu ? ' active' : ''}`}>
                    <li><a href="#">Products</a></li>
                    <li><a href="#">Services</a></li>
                    <li><a href="#">Clinical Data</a></li>
                    <li><a href="#">Resource Library</a></li>
                    <li><a href="#">Partners</a></li>
                    <li><a href="#">About</a></li>
                    <li><a href="#">News</a></li>
                    <li className="mobile-contact-btn"><button className="contact-btn">Contact Us</button></li>
                </ul>

                {/* <button className="contact-btn desktop-contact-btn">Contact Us</button> */}
            </nav>
        </>
    );
};

export default Navbar;
