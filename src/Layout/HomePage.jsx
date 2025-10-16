import React from "react";
import "./HomePage.css";
import DeviceImg from "../assets/center-image.png"; // Replace with your image file
import Rectangle from "../assets/right-rectangle.png"
import Q from "../assets/q-vector.png"

const HomePage = () => (
    <>
        <div className="homepage-container">
            <div className="homepage-content">
                <div className="left-section">
                    <h1>
                        A New Era in <br />
                        <span className="highlight">Interventional </span>
                        <br />
                        <span className="highlight">Imaging </span>
                    </h1>
                    <p className="subtitle">Reduce Dose up to 84%*</p>
                    <div className="button-group">
                        <button className="btn-primary">Learn More</button>
                        <button className="btn-secondary">Watch Video</button>
                    </div>
                </div>

                <div class="right-section">
                    {/* <!-- abhi sirf background image, koi aur image nahi --> */}
                    <div className="right-section">
                        <img
                            src={Q}
                            alt="decor"
                            className="right-png"
                        />
                    </div>

                </div>

                <img
                    src={DeviceImg}
                    alt="center"
                    className="center-home-png"
                />

            </div>
        </div>



    </>
);

export default HomePage;
