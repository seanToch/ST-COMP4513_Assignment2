
// Dropdowns to select Shipping Option and Destination
const ShippingOptions = (props) => {
    return (
        <section className="w-full max-w-xs space-y-3 rounded-xl border border-line bg-white p-4">
            <h2 className="text-lg font-semibold text-brand">Shipping</h2>

            <label className="block text-sm font-medium text-stone">
                Method
                <select
                    value={props.method}
                    onChange={e => props.handleMethodChange(e.target.value)}
                    disabled={props.disabled}
                    className="mt-1 block w-full rounded-lg border border-line bg-white px-3 py-2 text-base font-normal text-granite focus:border-brand focus:outline-none disabled:opacity-40"
                >
                    {props.methods.map(name => (
                        <option key={name} value={name}>{name}</option>
                    ))}
                </select>
            </label>

            <label className="block text-sm font-medium text-stone">
                Destination
                <select
                    value={props.destination}
                    onChange={e => props.handleDestinationChange(e.target.value)}
                    disabled={props.disabled}
                    className="mt-1 block w-full rounded-lg border border-line bg-white px-3 py-2 text-base font-normal text-granite focus:border-brand focus:outline-none disabled:opacity-40"
                >
                    {props.destinations.map(name => (
                        <option key={name} value={name}>{name}</option>
                    ))}
                </select>
            </label>
        </section>
    );
};

export default ShippingOptions;