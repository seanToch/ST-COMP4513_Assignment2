import { useEffect, useRef } from 'react';

// Confirms Removal Of an Items From The Cart
const ConfirmDialog = (props) => {
    const dialogRef = useRef(null);

    useEffect(() => {
        if (props.open) {
            dialogRef.current.showModal();
        } else {
            dialogRef.current.close();
        }
    }, [props.open]);

    return (
        <dialog ref={dialogRef} onClose={props.onCancel} className="rounded-xl bg-white backdrop:bg-black/60">
            <div className="w-80 p-6">
                <p className="mb-6 text-lg">{props.message}</p>
                <div className="flex justify-end gap-3">
                    <button onClick={props.onCancel} className="rounded-lg border border-line bg-white px-4 py-2 hover:bg-brand-light">Cancel</button>
                    <button onClick={props.onConfirm} className="rounded-lg bg-danger px-4 py-2 font-semibold text-white hover:opacity-90">Yes, remove</button>
                </div>
            </div>
        </dialog>
    );
};

export default ConfirmDialog;