
// DropDown Selector To Change Sorting Option
const SortSelector = (props) => {
    return (
        <label className="font-medium">
            Sort:{' '}
            <select value={props.sortBy} onChange={e => props.handleSortChange(e.target.value)} className="ml-1 rounded-lg border border-line bg-white px-3 py-1.5 font-normal focus:border-brand focus:outline-none">
                <option value="name">Product Name</option>
                <option value="price">Price</option>
                <option value="category">Category</option>
            </select>
        </label>
    );
};

export default SortSelector;