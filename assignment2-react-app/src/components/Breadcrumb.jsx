// Import Tools
import { Link } from 'react-router-dom';

// Breadcrumb With Links
const Breadcrumb = (props) => {
    return (
        <nav className="text-sm text-stone" aria-label="Breadcrumb">
            <Link to="/" className="text-brand hover:underline">Home</Link> &gt; <Link to="/browse" className="text-brand hover:underline">Browse</Link> &gt; <span>{props.title}</span>
        </nav>
    );
};

export default Breadcrumb;