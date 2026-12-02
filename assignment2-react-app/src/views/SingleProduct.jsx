// Import Tools
import { useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { ProductsContext } from '../context/ProductsContext';
import { CartContext } from '../context/CartContext';
import { toast } from 'react-hot-toast';

// Import Components
import Breadcrumb from '../components/Breadcrumb.jsx';
import ProductImage from '../components/ProductImage.jsx';
import ProductInfo from '../components/ProductInfo.jsx';
import AddToCart from '../components/AddToCart.jsx';
import ProductTabs from '../components/ProductTabs.jsx';


const SingleProduct = () => {
    // Contexts
    const { products } = useContext(ProductsContext);
    const { addToCart } = useContext(CartContext);

    // Pulling ID from the URL and Finding Product
    const { id } = useParams();
    const product = products.find(item => item.id === Number(id));

    // Incorrect ID Error
    if (product === undefined) {
        return <p className="py-16 text-center text-stone">Product not found.</p>;
    }

    // Calls addTOCart With This Product And Chosen Quantity. Displays Toast Msg
    const handleAddToCart = (quantity) => {
        addToCart(product, quantity);
        toast.success(`${product.title} Added To Cart. YIPPEE!`);
    };

    return (
        <div className="space-y-8">
            <Breadcrumb title={product.title} />

            <div className="flex flex-wrap gap-8">
                <ProductImage image={product.images[0]} title={product.title} />

                <div className="min-w-72 flex-1 space-y-4">
                    <ProductInfo product={product} />
                    <AddToCart inStock={product.stock > 0} handleAddToCart={handleAddToCart} />
                </div>
            </div>

            <ProductTabs product={product} />
        </div>
    );
};

export default SingleProduct;