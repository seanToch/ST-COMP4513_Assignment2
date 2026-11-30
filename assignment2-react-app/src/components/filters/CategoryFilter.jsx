
// Input Field For Category Filter
const CategoryFilter = (props) => {

    return (
        <details>
            <summary className="cursor-pointer font-bold text-brand">Category</summary>
            {props.categories.map(category => (
                <label key={category} className="flex items-center gap-2 capitalize">
                    <input
                        type="checkbox"
                        checked={props.selected.includes(category)}
                        onChange={() => props.toggleFilterItem('categories', category)}
                        className="accent-brand"
                    />
                    {category}
                </label>
            ))}
        </details>
    );
};

export default CategoryFilter;