# COMP 4513 Assignment 2 DEV

ASSIGNMENT 2 DEVELOPMENT REPO -- BrowserRouter Swapped For HashRouter Due To Hosting Issues

**CODE CITATIONS**

***TailWind CSS:*** Site was styled using Tailwind CSS. My process for styling involved using Claude.ai to generate an initial inline class style which I then modifed to fit my liking and the theme of the site.

***General Markup Assistance*** Claude.ai was used to create basic HTML Markup templates for certain components which I adapted into my JSX code return statements. This was to speed up development. JSX markeup was not generated directly. Components where this was done include: (*ShoppingCart.jsx | CartItemRow.jsx | FilterPanel.jsx | ProductItem.jsx | ReviewTab.jsx*)

 ***About Dialog:*** Utilized Claude.ai to assist with code writing and troubleshooting to get the "About" dialogbox working. State and showModal were used for this, lines written or modifed based on Claudes outputs have been marked with comments. I then was able to use the code and what I had learned from the About Dialog box to implement the same type of feature for confirming cart item removal. Generative AI was NOT used for the second Dialog Box implementation.




**EXTERNAL LEARNING RESOURCES**

***General:*** Overall, google searches were used quite heavily when determining what to use for certain features. Any new concepts I would typically first use W3schools.com or ReactRouter.com to get a basic understanding. Generative AI was used to delve deeper into learning the topic if needed.

***React-Hot-Toast:*** Used the official documentation to implement the toast messages: https://react-hot-toast.com/docs

***UseParams:*** USed W3Schools to get a basic understanding of the useParams hook. It was used in the single product view to retrive the supplied ID in the URL: https://www.w3schools.com/react/react_router.asp

***UseNavigate:*** Used ReactRouter to learn use navigate which I used in the checkout process as it must be triggered after other actions are completed such as clearing the cart context: https://reactrouter.com/api/hooks/useNavigate

***Sets:*** Used W3Schools to learn JS Sets which was used to setup the categories for the filter as mentioned in the assignment: https://www.w3schools.com/js/js_sets.asp

***Math.Ceil|Math.Floor:*** Used to round up for down in multiple locations such as ratings filter, cart count and pageinations: https://www.w3schools.com/jsref/jsref_ceil.asp

***ToFixed:*** USed in many places to round price values to 2 decimals. Learned Via W3Schools: https://www.w3schools.com/jsref/jsref_tofixed.asp

***Repeat:*** Learned .Repeat through W3Schools and used it for the rating stars component with a start character: https://www.w3schools.com/jsref/jsref_repeat.asp

***Slice*** Learned through W3Schools. Was used to take a chunk out of the main products array for either featured products or the browse pages: https://www.w3schools.com/jsref/jsref_slice_array.asp
