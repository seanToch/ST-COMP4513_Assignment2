import { useEffect, useRef } from 'react';

// Dialog Box Function -- Assisted/Troubleshot With Claude.ai
const AboutDialog = (props) => {
  const dialogRef = useRef(null);

  // If Open state is true, show modal else hide the box -- Assisted/Troubleshot With Claude.ai
  useEffect(() => {
    if (props.open) {
      dialogRef.current.showModal();
    } else {
      dialogRef.current.close();
    }
  }, [props.open]);

  // Return Dialog Markup -- Assisted/Troubleshot With Claude.ai
  return (
    <dialog ref={dialogRef} onClose={props.onClose} className="max-h-[80vh] w-full max-w-lg rounded-xl bg-white backdrop:bg-black/60">
      <div className="relative p-6">
        <button onClick={props.onClose} aria-label="Close" className="absolute right-3 top-3 text-2xl leading-none text-stone hover:text-danger">&times;</button>

        <h1 className="mb-4 text-2xl font-bold text-brand">About</h1>

        <p className="text-stone">ABOUT INFO</p>
        <button onClick={props.onClose} className="mt-6 rounded-lg bg-brand px-5 py-2 font-semibold text-white hover:bg-brand-dark">Close</button>
       </div>
    </dialog>
  );
};

export default AboutDialog;