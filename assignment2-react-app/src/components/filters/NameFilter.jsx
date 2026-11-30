
// Input Field For Name Filter
const NameFilter = (props) => {

    return (
        <details open>
            <summary className="cursor-pointer font-bold text-brand">Name</summary>
            <input
                type="text"
                value={props.name}
                placeholder="Search by name"
                onChange={e => props.updateFilter('name', e.target.value)}
                className="mt-2 w-full rounded-lg border border-line px-3 py-1.5 focus:border-brand focus:outline-none"
            />
        </details>
    );
};

export default NameFilter;