
// Returns Rating STar Diagram
const StarRating = (props) => {

    // Sets Number Of Filled In Stars Vs Empty Stars
    const stars = Math.round(props.rating);
    const empty = 5 - stars;

    return (
        <span className="stars">
            {'★'.repeat(stars)}{'☆'.repeat(empty)}
        </span>
    );
};

export default StarRating;