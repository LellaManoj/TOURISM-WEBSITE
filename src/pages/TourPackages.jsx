
import React, { useState } from "react";
import PackageCard from "../components/PackageCard";
import packages from "../data/packages";
import PackageHero from "../components/PackageHero";
import PackageFilter from "../components/PackageFilter";

function TourPackages() {

    const [minPrice, setMinPrice] = useState(0);
    const [maxPrice, setMaxPrice] = useState(100000);
    const [sortOrder, setSortOrder] = useState("default");
    const [category, setCategory] = useState("All");

    // Filter packages based on budget and category
    const filteredPackages = packages
        .filter((item) => {
            const matchesBudget =
                item.price >= minPrice &&
                item.price <= maxPrice;

            const matchesCategory =
                category === "All" ||
                item.category === category;

            return matchesBudget && matchesCategory;
        })
        .sort((a, b) => {
            if (sortOrder === "low-high") {
                return a.price - b.price;
            }

            if (sortOrder === "high-low") {
                return b.price - a.price;
            }

            return 0;
        });

    // Clear all filters
    const clearFilters = () => {
        setMinPrice(0);
        setMaxPrice(100000);
        setCategory("All");
        setSortOrder("default");
    };

    return (
        <div className="tour-packages-page">

            {/* Hero Section */}
            <PackageHero />

            {/* Packages Section */}
            <section className="packages-list">

                <div className="packages-heading">
                    <span>FIND YOUR PERFECT HOLIDAY</span>
                    <h2>Explore Our Tour Packages</h2>
                    <p>
                        Discover exciting destinations and choose
                        the perfect trip for your budget.
                    </p>
                </div>

                <div className="packages-layout">

                    {/* Left Filter Sidebar */}
                    <PackageFilter
                        minPrice={minPrice}
                        maxPrice={maxPrice}
                        onMinPriceChange={setMinPrice}
                        onMaxPriceChange={setMaxPrice}
                        category={category}
                        onCategoryChange={setCategory}
                        onClearFilters={clearFilters}
                    />

                    {/* Right Package Results */}
                    <div className="packages-results">

                        <div className="packages-results-top">

                            <p>
                                Showing {filteredPackages.length} packages
                            </p>

                            <div className="sort-packages">
                                <label htmlFor="sortPackages">
                                    Sort By:
                                </label>

                                <select
                                    id="sortPackages"
                                    value={sortOrder}
                                    onChange={(e) =>
                                        setSortOrder(e.target.value)
                                    }
                                >
                                    <option value="default">
                                        Recommended
                                    </option>

                                    <option value="low-high">
                                        Price: Low to High
                                    </option>

                                    <option value="high-low">
                                        Price: High to Low
                                    </option>
                                </select>
                            </div>

                        </div>

                        {/* Package Cards */}
                        <div className="packages-grid">

                            {filteredPackages.length > 0 ? (
                                filteredPackages.map((item) => (
                                    <PackageCard
                                        key={item.id}
                                        packageData={item}
                                    />
                                ))
                            ) : (
                                <div className="no-packages">
                                    <h3>No Packages Found</h3>
                                    <p>
                                        Try changing your budget or
                                        destination filters.
                                    </p>

                                    <button onClick={clearFilters}>
                                        Clear Filters
                                    </button>
                                </div>
                            )}

                        </div>

                    </div>

                </div>

            </section>

        </div>
    );
}

export default TourPackages;


