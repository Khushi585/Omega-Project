import "./RiskAndTruBlockSection.css";
import patientSplitImage from "../assets/ss.png"; // Replace with your image path
import doctorImage from "../assets/Risk.png"; // Replace with your image path

const RiskAndTruBlockSection = () => {
    return (
        <section className="risk-trublock-section container-fluid my-5">
            {/* Risk Section */}
            <div className="risk-section d-flex flex-column align-items-center px-3 px-md-5">
                <div className="risk-top d-flex position-relative w-100">
                    {/* Left Risk to Patients */}
                    <div className="risk-side risk-left flex-fill d-flex flex-column align-items-center text-center px-2 px-md-4">
                        <h4 className="risk-title">Risk To Patients</h4>
                        <div className="risk-box my-3 shadow rounded">
                            <div className="risk-box-header  text-white">
                                Stochastic Effects*
                            </div>
                            <div className="risk-box-body px-3 py-2">
                                A single hospital visit for cardiac interventions often surpasses 50 mSv which is equivalent to 2500 chest X-rays, significantly increasing the risk for cancer.
                            </div>
                        </div>
                    </div>

                    {/* Center Image */}
                    <div className="risk-image-container position-relative flex-grow-0 mx-4 mx-md-5">
                        <img
                            src={patientSplitImage}
                            alt="Patient Split"
                            className="patient-split-image"
                            draggable={false}
                        />
                       
                    </div>

                    {/* Right Risk to Physicians */}
                    <div className="risk-side risk-right flex-fill d-flex flex-column align-items-center text-center px-2 px-md-4">
                        <h4 className="risk-title">Risk To Physicians</h4>
                        <div className="risk-box my-3 shadow rounded">
                            <div className="risk-box-header  text-white">Cataracts*</div>
                            <div className="risk-box-subheader">50%</div>
                            <div className="risk-box-body px-3 py-2">
                                Significant posterior subcapsular lens changes.
                            </div>
                        </div>
                        <div className="risk-box my-3 shadow rounded">
                            <div className="risk-box-header  text-white">Stroke*</div>
                            <div className="risk-box-subheader">34%</div>
                            <div className="risk-box-body px-3 py-2">
                                Increase in stroke risk compared to other medical staff.
                            </div>
                        </div>
                    </div>
                </div>

                {/* Citation Text */}
                <small className="citation-text text-center px-md-5 mt-3">
                    (1) Picano P, Vano E, Semelka R & Berlendis D. The american college of radiology white paper on radiation dose in medical imaging: implications on the practice of cardiovascular imaging. Cardiovasc Ultrasound, 2007;5(1), DOI 10.1186/1476-7120-5-37. (2) Andreassi MG, Piccaluga E, Gargani L, Sabatino L, et al. Radial artery versus femoral artery access for coronary angiography: a systematic review and meta-analysis. Journal of Cardiovasc Med, 2019;20(7):517-526.
                </small>
            </div>

            {/* TruBlock Section */}
            <div className="trublock-section d-flex flex-column flex-md-row w-100 mt-5">
                {/* Text Content */}
                <div className="trublock-left flex-fill text-white d-flex flex-column justify-content-center px-4 px-md-5 py-5">
                    <h3 className="trublock-title mb-4">TruBlock™ & Clear <br /> Vision</h3>
                    <p className="trublock-text mb-3">
                        Experience the precision of our TruBlock™ technology, which <br /> concentrates on the region of interest while safeguarding <br />surrounding anatomy.
                    </p>
                    <p className="trublock-text">
                        Coupled with our advanced image processing, you receive <br /> crystal-clear images in both cine and fluoro modes, facilitating <br /> better diagnosis and treatment.
                    </p>
                </div>

                {/* Image Content */}
                <div className="trublock-right flex-fill">
                    <img
                        src={doctorImage}
                        alt="Doctor viewing X-ray"
                        className="img-fluid w-100 h-100 trublock-image"
                        draggable={false}
                    />
                </div>
            </div>
        </section>
    );
};

export default RiskAndTruBlockSection;