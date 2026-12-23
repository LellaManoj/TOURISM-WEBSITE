
import React from "react";
import "../styles/Packages.css";
import { useNavigate } from "react-router-dom";

function PackageCard({ packageData }) {
    const navigate = useNavigate();

    return (
        <div className="package-card">

            <img
                src={packageData.image}
                alt={packageData.name}
            />

            <div className="package-card-content">

                <h3>{packageData.name}</h3>

                <p className="package-duration">
                    <i className="bi bi-clock"></i>
                    {packageData.duration}
                </p>

                <div className="package-price">
                    <span>Starting from</span>
                    <h3>
                        ₹{packageData.price.toLocaleString("en-IN")}
                    </h3>
                </div>

                <button
                    className="package-details-btn"
                    onClick={() => navigate(`/packages/${packageData.id}`)}
                >
                    View Details
                    <i className="bi bi-arrow-right"></i>
                </button>

            </div>

        </div>
    );
}

export default PackageCard;
