
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import packages from "../data/packages";
import "../styles/PackageDetails.css";

function PackageDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const packageData = packages.find(
        (item) => item.id === Number(id)
    );

    if (!packageData) {
        return (
            <div className="package-not-found">
                <h2>Package Not Found</h2>
                <button onClick={() => navigate("/packages")}>
                    Back to Packages
                </button>
            </div>
        );
    }

    return (
        <div className="package-details-page">

            {/* Package Banner */}
            <section
                className="package-details-hero"
                style={{ backgroundImage: `url(${packageData.image})` }}
            >
                <div className="package-details-overlay">
                    <span>{packageData.location}</span>
                    <h1>{packageData.name}</h1>
                    <p>{packageData.duration}</p>
                </div>
            </section>

            {/* Package Overview */}
            <section className="package-details-container">

                <div className="package-overview">
                    <div>
                        <span className="details-label">ABOUT THIS JOURNEY</span>
                        <h2>Discover Your Journey</h2>
                        <p>{packageData.description}</p>
                    </div>

                    <div className="package-booking-card">
                        <span>Starting from</span>
                        <h2>₹{packageData.price.toLocaleString("en-IN")}</h2>
                        <p>{packageData.duration}</p>

                        <button onClick={() => alert("Booking feature coming soon!")}>
                            Book This Package
                            <i className="bi bi-arrow-right"></i>
                        </button>
                    </div>
                </div>

                {/* Day-wise Itinerary */}
                <div className="itinerary-section">
                    <span className="details-label">YOUR TRAVEL PLAN</span>
                    <h2>Day-by-Day Itinerary</h2>

                    <div className="itinerary-list">
                        {packageData.itinerary.map((item) => (
                            <div className="itinerary-card" key={item.day}>
                                <div className="itinerary-day">
                                    <span>DAY</span>
                                    <h3>{item.day}</h3>
                                </div>

                                <div className="itinerary-content">
                                    <h3>{item.title}</h3>
                                    <p>{item.description}</p>

                                    <ul>
                                        {item.activities.map((activity, index) => (
                                            <li key={index}>
                                                <i className="bi bi-check-circle-fill"></i>
                                                {activity}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Inclusions and Exclusions */}
                <div className="package-inclusions-section">

                    <div className="inclusion-card">
                        <h3>
                            <i className="bi bi-check-circle-fill"></i>
                            What's Included
                        </h3>

                        {packageData.inclusions.map((item, index) => (
                            <p key={index}>
                                <i className="bi bi-check2"></i>
                                {item}
                            </p>
                        ))}
                    </div>

                    <div className="exclusion-card">
                        <h3>
                            <i className="bi bi-x-circle-fill"></i>
                            What's Not Included
                        </h3>

                        {packageData.exclusions.map((item, index) => (
                            <p key={index}>
                                <i className="bi bi-x"></i>
                                {item}
                            </p>
                        ))}
                    </div>

                </div>

                <button
                    className="back-packages-btn"
                    onClick={() => navigate("/packages")}
                >
                    <i className="bi bi-arrow-left"></i>
                    Back to All Packages
                </button>

            </section>
        </div>
    );
}

export default PackageDetails;
 