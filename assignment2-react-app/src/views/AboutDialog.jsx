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

        <h2 className="mt-5 mb-1 text-lg font-semibold text-brand">The Project</h2>
        <p className="text-stone">
          Summit Supply Company is a single page application site that pulls from the "Dummy.Json" products API. 
          The site is built using React Javascript(Vite in this case) and styled with Tailwind CSS. Developed in Github 
          Codespaces, the project files include 5 main View Components, 2 Context Providers, 4 filter specific components 
          and over 20 additional components. State variables and props drilling are used extes\nsivley for site functionality
          while view navigation is handled vis BrowserRouter. Additionally, useRef, useNavigate and useEffect hooks are used 
          in several places.
        </p>

        <h2 className="mt-5 mb-1 text-lg font-semibold text-brand">Group Members</h2>
        <p className="text-stone">Sean Tocheniuk</p>

        <h2 className="mt-5 mb-1 text-lg font-semibold text-brand">Development Repository</h2>
        <a href="https://github.com/seanToch/ST-COMP4513_Assignment2.git" className="text-brand underline hover:text-accent">
          Onwards, To GitHub!
        </a>

        <h2 className="mt-5 mb-1 text-lg font-semibold text-brand">Deployment Repository</h2>
        <a href=""  className="text-brand underline hover:text-accent">
          Time For The "Great Journey" To GitHub
        </a>

        <h2 className="mt-5 mb-1 text-lg font-semibold text-brand">Code Citation</h2>
        <ul className="list-inside list-disc text-stone">
          <li>
            TailWind CSS: Site was styled using Tailwind CSS. My process for styling involved using Claude.ai to 
            generate an initial inline class style which I then modifed to fit my liking and the theme of the site.
          </li>
          <li>
            General Markup Assistance Claude.ai was used to create basic HTML Markup templates for certain components 
            which I adapted into my JSX code return statements. This was to speed up development. JSX markeup was not 
            generated directly. Components where this was done include: (ShoppingCart.jsx | CartItemRow.jsx | FilterPanel.jsx 
            | ProductItem.jsx | ReviewTab.jsx)
          </li>
          <li>
            About Dialog: Utilized Claude.ai to assist with code writing and troubleshooting to get the "About" dialogbox working. 
            State and showModal were used for this, lines written or modifed based on Claudes outputs have been marked with 
            comments. I then was able to use the code and what I had learned from the About Dialog box to implement the same 
            type of feature for confirming cart item removal. Generative AI was NOT used for the second Dialog Box implementation.
          </li>
        </ul>

        <h2 className="mt-5 mb-1 text-lg font-semibold text-brand">External Learning Resources</h2>
        <ul className="list-inside list-disc text-stone">
          <li>
            General: Overall, google searches were used quite heavily when determining what to use for certain features. 
            Any new concepts I would typically first use W3schools.com or ReactRouter.com to get a basic understanding. 
            Generative AI was used to delve deeper into learning the topic if needed.
          </li>
          <li>
            ADDITIONAL DETAILS IN THE README
          </li>
        </ul>
        <button onClick={props.onClose} className="mt-6 rounded-lg bg-brand px-5 py-2 font-semibold text-white hover:bg-brand-dark">Close</button>
      </div>
    </dialog>
  );
};

export default AboutDialog;