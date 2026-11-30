// Import Tools
import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ProductsContext } from '../context/ProductsContext';

// Import Components
import ProductGrid from '../components/ProductGrid.jsx';
import HeroImage from '../assets/heroImage.jpeg';

// Home View
const Home = () => {
    // Product Context
    const { products } = useContext(ProductsContext);

    // Copy The First Chunk OF Products 
    const featuredProducts = products.slice(69, 79);


    return (
        <div className="space-y-12">

            {/* <section className="rounded-xl bg-brand px-6 py-20 text-center text-white"> */}
            <section
                style={{ backgroundImage: `linear-gradient(rgba(20, 53, 39, 0.65), rgba(20, 53, 39, 0.65)), url(${HeroImage})` }}
                className="rounded-xl bg-cover bg-center px-6 py-28 text-center text-white"
            >
                <h1 className="text-4xl font-bold">Welcome to Summit Supply Company</h1>
                <p className="mt-3 text-lg text-white/80">Shop High Altitude Products At Low Altitude Prices</p>
                <Link to="/browse" className="mt-8 inline-block rounded-lg bg-accent px-8 py-3 font-semibold text-white transition-colors hover:bg-accent-dark">Explore</Link>
            </section>

            <section>
                <h2 className="mb-4 text-2xl font-bold text-brand">Featured Products</h2>
                <ProductGrid products={featuredProducts} />
            </section>

        </div>
    );
};

export default Home;