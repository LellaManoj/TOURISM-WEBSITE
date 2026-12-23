
import React from "react";
import PackageCard from "../components/PackageCard";
import packages from "../data/packages";
import "../styles/Packages.css";

function Packages() {

    return (
        <section className="packages-list">

            <h2>Explore Our Tour Packages</h2>

            <div className="packages-grid">

                {packages.map((item) => (
                    <PackageCard
                        key={item.id}
                        packageData={item}
                    />
                ))}

            </div>

        </section>
    );

}

export default Packages;
