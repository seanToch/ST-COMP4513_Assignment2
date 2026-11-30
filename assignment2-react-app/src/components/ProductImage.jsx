// Import Tools
import { useState } from 'react';

// Import Components
import ImageModal from './ImageModal.jsx';

// Opens a Modal When Clicked
const ProductImage = (props) => {

    // Image Open/Closed State
    const [modalOpen, setModalOpen] = useState(false);

    return (
        <div className="w-full max-w-md rounded-xl border border-line bg-white p-4">
            <img
                src={props.image}
                alt={props.title}
                onClick={() => setModalOpen(true)}
                className="aspect-square w-full cursor-zoom-in object-contain"
            />
            <ImageModal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                image={props.image}
                title={props.title}
            />
        </div>
    );
};

export default ProductImage;