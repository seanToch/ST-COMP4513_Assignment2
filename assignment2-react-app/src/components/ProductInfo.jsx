//Import Components
import ProductRating from './ProductRating.jsx';


const ProductInfo = (props) => {
    let stockMessage;

    // If In-Stock Display That Amount Otherwise Out Of Stock
    if (props.product.stock > 0) {
        stockMessage = `In stock (${props.product.stock} available)`;
    } else {
        stockMessage = 'Out of stock';
    }

    // ReturnsInfo With The Rating
    return (
        <div className="space-y-3">
            <h1 className="text-3xl font-bold text-brand">{props.product.title}</h1>
            <p className="text-2xl font-semibold">${props.product.price.toFixed(2)}</p>
            <p className="text-sm text-stone">SKU: {props.product.sku} </p>
            <p><ProductRating rating={props.product.rating} /> ({props.product.rating})</p>

            <ul className="flex flex-wrap gap-2">
                {props.product.tags.map(tag => (
                    <li key={tag} className="rounded-full bg-brand-light px-3 py-0.5 text-sm text-brand-dark">{tag}</li>
                ))}
            </ul>

            <p><strong>{stockMessage}</strong></p>
            <p className="text-stone">{props.product.description}</p>
        </div>
    );
};

export default ProductInfo;