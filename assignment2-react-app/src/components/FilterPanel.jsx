// Import Filter Functions
import NameFilter from './filters/NameFilter.jsx';
import CategoryFilter from './filters/CategoryFilter.jsx';
import RatingFilter from './filters/RatingFilter.jsx';
import PriceFilter from './filters/PriceFilter.jsx';


// Side Filter That Holds All Filter Controls
const FilterPanel = (props) => {
    return (
        <aside className="w-60 shrink-0 space-y-3 self-start rounded-xl border border-line bg-white p-4">
           <h2 className="text-lg font-semibold text-brand">Filter Items</h2>
            <NameFilter name={props.currentFilters.name} updateFilter={props.updateFilters} />
            <CategoryFilter
                categories={props.categories}
                selected={props.currentFilters.categories}
                toggleFilterItem={props.toggleFilterItem}
            />
            <RatingFilter selected={props.currentFilters.ratings} toggleFilterItem={props.toggleFilterItem} />
            <PriceFilter
                priceUnder={props.currentFilters.priceUnder}
                priceOver={props.currentFilters.priceOver}
                updateFilter={props.updateFilters}
            />
        </aside>
    );
};

export default FilterPanel;