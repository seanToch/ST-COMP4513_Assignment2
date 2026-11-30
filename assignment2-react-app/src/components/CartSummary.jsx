
// Displays Cart Total, Tax, Shipping and Checkout Button
const CartSummary = (props) => {
    return (
        <section className="w-full max-w-sm space-y-2 rounded-xl border border-line bg-white p-4">
            <h2 className="mb-3 text-lg font-semibold text-brand">Summary</h2>
            <p className="flex justify-between"><span>Merchandise</span> <span>${props.merchandise.toFixed(2)}</span></p>
            <p className="flex justify-between"><span>Shipping</span> <span>${props.shipping.toFixed(2)}</span></p>
            <p className="flex justify-between"><span>Tax</span> <span>${props.tax.toFixed(2)}</span></p>
            <p className="flex justify-between border-t border-line pt-2 text-lg font-bold"><span>Total</span> <span>${props.total.toFixed(2)}</span></p>
            <button onClick={props.handleCheckout} disabled={props.disabled} className="mt-2 w-full rounded-lg bg-accent px-5 py-2.5 font-semibold text-white transition-colors hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-40">
                Checkout
            </button>
        </section>
    );
};

export default CartSummary;