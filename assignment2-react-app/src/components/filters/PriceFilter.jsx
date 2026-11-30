
// Input Fields FOr Price Filter
const PriceFilter = (props) => {

    return (
        <details>
            <summary className="cursor-pointer font-bold text-brand">Price</summary>
            <label className="mt-2 flex items-center gap-2">
                Under $
                <input
                    type="number"
                    min="0"
                    value={props.priceUnder}
                    onChange={e => props.updateFilter('priceUnder', e.target.value)}
                    className="w-24 rounded-lg border border-line px-2 py-1 focus:border-brand focus:outline-none"
                />
            </label>
            <label className="mt-2 flex items-center gap-2">
                Over $
                <input
                    type="number"
                    min="0"
                    value={props.priceOver}
                    onChange={e => props.updateFilter('priceOver', e.target.value)}
                    className="w-24 rounded-lg border border-line px-2 py-1 focus:border-brand focus:outline-none"
                />
            </label>
        </details>
    );
};

export default PriceFilter;