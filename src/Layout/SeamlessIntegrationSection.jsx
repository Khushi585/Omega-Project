import React from "react";
import "./SeamlessIntegrationSection.css";
import machineLeftImage from "../assets/Eview 2.png";
import backgroundVectorImage from "../assets/Vector.png";
import machineRightImage from '../assets/onon.png'

const SeamlessIntegrationSection = ({
}) => {
    return (
        <section className="seamless-integration-section container px-3 px-md-5 text-center">
            <div className="images-wrapper position-relative d-flex justify-content-center align-items-center ">
                {/* Background Vector */}
                {backgroundVectorImage && (
                    <img
                        src={backgroundVectorImage}
                        alt="Background Vector"
                        className="background-vector position-absolute"
                        draggable={false}
                    />
                )}


                {machineLeftImage && (
                    <img
                        src={machineLeftImage}
                        alt="Left Medical Machine"
                        className="machine-left img-fluid"
                        draggable={false}
                    />
                )}


                <div className="connection-line">  </div>

                {/* Right Machine with zoom circle */}
                <div className="machine-right-container position-relative">
                    {machineRightImage && (
                        <img
                            src={machineRightImage}
                            alt="Right Medical Machine"
                            className="machine-right img-fluid"
                            draggable={false}
                        />
                    )}


                </div>
            </div>
            <div className="section">
                {/* Text Content */}
                <h2 className="section-title mb-2">
                    Seamless Integration: <br />
                    <strong>AI-Powered Precision</strong>
                </h2>
                <p className="section-text mb-1">
                    Our AI technology doesn’t just reduce radiation; it enhances your workflow. It intuitively detects your
                    region of interest, adjusting seamlessly without interrupting your critical work.
                </p>
                <p className="section-text mb-4">
                    This integration means you can focus on what matters most – Patient Care.
                </p>

                {/* Call to Action Button */}
                <button type="button" className="btn btn-primary px-4 py-2">
                    Learn More
                </button>
            </div>
        </section>
    );
};

export default SeamlessIntegrationSection;