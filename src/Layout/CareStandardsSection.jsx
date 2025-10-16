import React from "react";
import "./CareStandardsSection.css";
import graphImage from "../assets/Graph.png"

const CareStandardsSection = () => {
    return (
        <section className="care-standards-section text-center ">
            <h2 className="section-title mb-2">Setting New Care Standards</h2>
            <p className="section-subtitle mb-4">
                How much does AI-Imaging with FluoroShield® reduce radiation exposure? Include table
            </p>

            {/* Graph Image */}
            <div className="graph-image-container mb-5">
                <img
                    src={graphImage}
                    alt="Patient Radiation Dose Comparison Graph"
                    className="img-fluid graph-image"
                    draggable={false}
                />
            </div>

            {/* Blue footer section */}
            <div className="blue-footer d-flex flex-column justify-content-center align-items-center py-5 px-3 px-md-5">
                <p className="footer-text mb-4">
                    We’re not just developing technology; we’re setting <br />new care standards. Ready to learn more?
                </p>
                <button type="button" className="btn btn-light contact-button px-4 py-2">
                    Contact Us Today!
                </button>
            </div>
        </section>
    );
};

export default CareStandardsSection;