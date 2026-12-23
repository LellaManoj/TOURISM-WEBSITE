
import React from "react";
import "../styles/Packages.css";

function PackageFilter({
    minPrice,
    maxPrice,
    onMinPriceChange,
    onMaxPriceChange,
    category,
    onCategoryChange,
    onClearFilters
}) {
    const categories = [
        "All",
        "Beach",
        "Nature",
        "Adventure",
        "Luxury",
        "International",
        "Family"
    ];

    return (
        <aside className="package-filter">

            <div className="filter-heading">
                <h3>Filter Packages</h3>
            </div>

            {/* Budget Filter */}
            <div className="filter-group">
                <h4>Your Budget</h4>

                <label>Minimum Budget</label>
                <input
                    type="number"
                    min="0"
                    value={minPrice}
                    onChange={(e) =>
                        onMinPriceChange(Number(e.target.value))
                    }
                />

                <label>Maximum Budget</label>
                <input
                    type="number"
                    min="0"
                    value={maxPrice}
                    onChange={(e) =>
                        onMaxPriceChange(Number(e.target.value))
                    }
                />
            </div>

            {/* Category Filter */}
            <div className="filter-group category-filter">
                <h4>Destination Type</h4>

                {categories.map((item) => (
                    <label key={item} className="category-option">
                        <input
                            type="radio"
                            name="category"
                            value={item}
                            checked={category === item}
                            onChange={() => onCategoryChange(item)}
                        />

                        <span>{item}</span>
                    </label>
                ))}
            </div>

            {/* Clear Filters */}
            <button
                type="button"
                className="clear-filter-btn"
                onClick={onClearFilters}
            >
                Clear All Filters
            </button>

        </aside>
    );
}

export default PackageFilter;
