import React from "react";
import "./RadiationSection.css";
import one from "../assets/one.png"
import two from "../assets/two.png"

const RadiationSection = () => {
    return (
        <section className="radiation-section">
            <div className="banner-section text-white d-flex flex-column justify-content-center align-items-center text-center px-3 px-md-5">
                <h2 className="banner-title">
                    Welcome to a <br />
                    <strong>Transformation in Interventional Imaging</strong>
                </h2>
                <p className="banner-subtitle mt-3">
                    Omega Medical Imaging is pioneering a groundbreaking leap with AI
                    Image-Guided Interventional <br />Systems. Our technology promises to
                    redefine what you expect from imaging in cardiology and <br />
                    gastroenterology.
                </p>
            </div>

            <div className="content">
                <div className="blue-sec">
                    <div>
                        <h3 className="content-title mb-4">Reducing Radiation <br /> Exposure</h3>
                        <p className="content-text">
                            Our AI systems herald a new standard, transcending traditional
                            imaging limits, reducing radiation exposure by up to 84%*.
                        </p>
                        <p className="content-text mb-5">
                            This innovation is not just an upgrade; it’s a complete overhaul of
                            safety standards, ensuring you and your patients are exposed to
                            significantly less risk.
                        </p>
                    </div>
                    <div className="sideImg">
                        <div className="row ">
                            <div className="col-12 col-md-4 offset-4">
                                <img
                                    src={one}
                                    alt="Radiation Exposure 1"
                                    className="rounded w-100"
                                />
                            </div>

                            <div className="col-12 col-md-4">
                                <img
                                    src={two}
                                    alt="Radiation Exposure 2"
                                    className="rounded w-100"
                                />
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
};

export default RadiationSection;