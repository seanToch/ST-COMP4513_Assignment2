// Options For Ratings
const starOptions = [1, 2, 3, 4, 5];

// Input Fields For Ratings Filter
const RatingFilter = (props) => {

    return (
        <details>
            <summary className="cursor-pointer font-bold text-brand">Rating</summary>
            {starOptions.map(stars => (
                <label key={stars} className="mt-1 flex items-center gap-2">
                    <input
                        type="checkbox"
                        checked={props.selected.includes(stars)}
                        onChange={() => props.toggleFilterItem('ratings', stars)}
                        className="accent-brand"
                    />
                    <span className="text-star">{'★'.repeat(stars)}</span>
                </label>
            ))}
        </details>
    );
};

export default RatingFilter;