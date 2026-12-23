import PackageCard from "../components/PackageCard";
import packages from "../data/packages";

<div className="packages-grid">

    {packages.map((item) => (
        <PackageCard
            key={item.id}
            packageData={item}
        />
    ))}

</div>