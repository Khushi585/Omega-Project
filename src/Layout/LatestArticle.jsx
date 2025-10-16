import "./LatestArticles.css";
import Poster1 from "../assets/poster1.png"
import Poster2 from "../assets/poster2.png"
import Poster3 from "../assets/poster3.png"

const LatestArticles = () => {
    return (
        <section className="latest-articles-section container py-5">
            <h2 className="section-title text-center mb-5">Latest Articles</h2>
            <div className="row text-center">
                {/* Editorials */}
                <div className="col-12 col-md-4 mb-4">
                    <div className="category-label py-2 mb-3 ">Editorials</div>
                    <img
                        src={Poster1}
                        alt="Editorials"
                        className="article-image img-fluid mx-auto"
                    />
                    <p className="article-title mt-3">
                        Proven Radiation Reduction in Interventional Labs
                    </p>
                    <a href="#!" className="view-all-link">
                        View All Editorials News
                    </a>
                </div>

                {/* Events */}
                <div className="col-12 col-md-4 mb-4">
                    <div className="category-label  py-2 mb-3">Events</div>
                    <img
                        src={Poster2}
                        alt="Events"
                        className="article-image img-fluid mx-auto"
                    />
                    <p className="article-title mt-3">
                        HITEC with Johns Hopkins (GI) Aug 24-25, 2023
                    </p>
                    <a href="#!" className="view-all-link">
                        View All Events News
                    </a>
                </div>

                {/* Press Release */}
                <div className="col-12 col-md-4 mb-4">
                    <div className="category-label  py-2 mb-3">Press Release</div>
                    <img
                        src={Poster3}
                        alt="Press Release"
                        className="article-image img-fluid mx-auto"
                    />
                    <p className="article-title mt-3">
                        Omega Medical Imaging Launches New Brand Identity
                    </p>
                    <a href="#!" className="view-all-link">
                        View All Press Release News
                    </a>
                </div>
            </div>
        </section>
    );
};

export default LatestArticles;