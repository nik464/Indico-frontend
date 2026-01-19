import "./Home.css";
import heroImg from "../assets/workshops/home/heroimg.png";
import modi from "../assets/workshops/home/leaders/modi.jpg";
import jitin from "../assets/workshops/home/leaders/jitin.jpg";
import ashwini from "../assets/workshops/home/leaders/ashwini.jpg";
import { useNavigate } from "react-router-dom";

export default function Home() {

    // ✅ STEP 1: initialize navigation
    const navigate = useNavigate();

    return (
        <div className="home">

            {/* HERO SECTION */}
            <section className="hero-home">
                <div className="hero-content-home container">
                    <div className="hero-text">
                        <h1>
                            <span className="dark">Up Your</span>{" "}
                            <span className="light">Skills</span>
                            <br />
                            <span className="dark">To Advance Your</span>
                            <br />
                            <span className="light">Career Path</span>
                        </h1>

                        <p>
                            Enhance your skills through hands-on training and
                            insightful lectures led by expert mentors.
                        </p>

                        {/* ✅ STEP 2: navigation on click */}
                        <button
                            className="cta-btn"
                            onClick={() => navigate("/workshops")}
                        >
                            Get Started
                        </button>
                    </div>

                    <div className="hero-image">
                        <img src={heroImg} alt="Student" />
                    </div>
                </div>
            </section>

            {/* OUR SUCCESS */}
            <section className="success">
                <h2>Our Success</h2>
                <p className="success-sub">
                    A proven record of excellence in technical education.
                </p>

                <div className="stats container">
                    <div><h3>15K+</h3><p>Students</p></div>
                    <div><h3>75%</h3><p>Total success</p></div>
                    <div><h3>35</h3><p>Main questions</p></div>
                    <div><h3>26</h3><p>Chief experts</p></div>
                    <div><h3>16</h3><p>Years of experience</p></div>
                </div>
            </section>

            {/* LEADERS QUOTES SECTION */}
            <section className="leaders">
                <div className="leaders-container">

                    <div className="leader">
                        <div className="leader-profile">
                            <img src={modi} alt="PM Modi" />
                            <h4>Shri Narendra Modi</h4>
                            <p className="designation">Hon’ble Prime Minister</p>
                        </div>

                        <blockquote>
                            Powered by the youth of India, we are making remarkable progress
                            in innovation and application of technology. It is also
                            strengthening our efforts to become self-reliant and a global
                            tech powerhouse.
                        </blockquote>
                    </div>

                    <div className="leader">
                        <div className="leader-profile">
                            <img src={ashwini} alt="Ashwini Vaishnaw" />
                            <h4>Shri Ashwini Vaishnaw</h4>
                            <p className="designation">
                                Hon’ble Minister of Electronics & Information Technology,
                                Railways, Information & Broadcasting
                            </p>
                        </div>

                        <blockquote>
                            India is at an inflection point. We must become a product nation—
                            moving from services to manufacturing semiconductors, components,
                            and finished products. This change in mindset will take us to the
                            next level of growth.
                        </blockquote>
                    </div>

                    <div className="leader">
                        <div className="leader-profile">
                            <img src={jitin} alt="Jitin Prasada" />
                            <h4>Shri Jitin Prasada</h4>
                            <p className="designation">
                                Hon’ble Minister of State – Electronics & Information Technology,
                                Ministry of Commerce and Industry
                            </p>
                        </div>

                        <blockquote>
                            India’s AI push is directly aligned with education, skill
                            development, innovation, and making startups and MSMEs globally
                            competitive. Youth must understand AI as it will shape education
                            and skills in the future.
                        </blockquote>
                    </div>

                </div>
            </section>
            
        </div>
    );
}
