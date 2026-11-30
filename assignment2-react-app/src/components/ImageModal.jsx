// Import Tools
import { useEffect, useRef } from 'react';


// Returns Modal Dialog Box
const ImageModal = (props) => {
    const dialogRef = useRef(null);

    useEffect(() => {
        if (props.open) {
            dialogRef.current.showModal();
        } else {
            dialogRef.current.close();
        }
    }, [props.open]);

    return (
        <dialog ref={dialogRef} onClose={props.onClose} className="rounded-xl bg-white backdrop:bg-black/60">
            <div className="relative p-4">
                <button onClick={props.onClose} aria-label="Close" className="absolute right-2 top-2 rounded-full bg-white px-2 text-2xl leading-none text-stone shadow hover:text-danger">&times;</button>
                <img src={props.image} alt={props.title} className="max-h-[80vh] max-w-full object-contain" />
            </div>
            </dialog>
    );
};

export default ImageModal;