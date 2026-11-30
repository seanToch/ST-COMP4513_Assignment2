import { useState } from 'react';
import SpecsTab from './SpecsTab.jsx';
import ReviewsTab from './ReviewsTab.jsx';

// Displays the Two Swapable Tabs Under The Product
const ProductTabs = (props) => {
    const [activeTab, setActiveTab] = useState('specs');

    let tabContent;

    if (activeTab === 'specs') {
        tabContent = <SpecsTab product={props.product} />;
    } else {
        tabContent = <ReviewsTab reviews={props.product.reviews} />;
    }

    // Number Of Reviews Shown On The Reviews Button
    const reviewCount = props.product.reviews.length;

    // Toggles Between The Two Tabs
    return (
        <section className="rounded-xl border border-line bg-white">
            <div className="flex gap-2 border-b border-line p-2">
                <button className="rounded-lg px-4 py-2 font-medium text-brand hover:bg-brand-light" onClick={() => setActiveTab('specs')}>
                    Specifications
                </button>
                <button className="rounded-lg px-4 py-2 font-medium text-brand hover:bg-brand-light" onClick={() => setActiveTab('reviews')}>
                    Reviews ({reviewCount})
                </button>
            </div>

            <div className="p-4">{tabContent}</div>
        </section>
    );
};

export default ProductTabs;