// Import Tools
import { useState } from 'react';


const AddToCart = (props) => {
    const [quantity, setQuantity] = useState(1);

    // Check If Its An Integer Above 1 Then Call AddToCArt Handler
    const onAddClick = () => {
        const amount = Math.floor(Number(quantity));

        if (amount >= 1) {
            props.handleAddToCart(amount);
        }
    };

    // Returns Add To Cart Input and Button
    return (
        <div className="flex items-end gap-3">
            <label className="text-sm font-medium text-stone">
                Quantity
                <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={e => setQuantity(e.target.value)}
                    className="mt-1 block w-20 rounded-lg border border-line bg-white px-3 py-2.5 text-base text-granite focus:border-brand focus:outline-none"
                /></label>
            <button onClick={onAddClick} disabled={!props.inStock} className="flex-1 rounded-lg bg-accent px-5 py-2.5 font-semibold text-white transition-colors hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-40">+ Add to Cart</button>
        </div>
    );
};

export default AddToCart;