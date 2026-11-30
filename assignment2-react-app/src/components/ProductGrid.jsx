import ProductItem from './ProductItem';

//Creates a Grid of Product Item Results Based On the Filters. Msg If No Results
const ProductGrid = (props) => {
    let content;

    if (props.products.length === 0) {
        content = <p className="col-span-full py-12 text-center text-stone">No products match your filters.</p>;
    } else {
        content = props.products.map(product => (
            <ProductItem key={product.id} product={product} />
        ));
    }

    return <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4">{content}</div>;
};

export default ProductGrid;