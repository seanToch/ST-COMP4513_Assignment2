// Import Tools
import { useContext } from 'react';
import { Link } from 'react-router-dom';

// Import Context
import { CartContext } from '../context/CartContext';

// Item Component links to SingleProduct andincludes an AddToCArt Button
const ProductItem = ({ product }) => {
    const { addToCart } = useContext(CartContext);

    return (
        <article className="flex flex-col rounded-xl border border-line bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
            <Link to={`/product/${product.id}`} className="flex-1">
                <img src={product.thumbnail} alt={product.title} className="aspect-square w-full rounded-lg bg-snow object-contain" />
                <h3 className="mt-3 font-medium">{product.title}</h3>
            </Link>
           <p className="mt-2 text-lg font-semibold text-brand">${product.price.toFixed(2)}</p>
           <button onClick={() => addToCart(product)} aria-label={`Add ${product.title} to cart`} className="mt-3 rounded-lg bg-accent px-4 py-2 font-semibold text-white transition-colors hover:bg-accent-dark">Add To Cart</button>
        </article>
    );
};

export default ProductItem;