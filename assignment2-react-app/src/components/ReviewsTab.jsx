// Import Components
import StarRating from './ProductRating.jsx';

// Builds a List Of Reviews With The Required Info And Ratings Using The Start Ratings Format
const ReviewsTab = (props) => {
    if (props.reviews.length === 0) {
        return <p className="text-stone">No reviews yet.</p>
    }

    return (
        <ul className="max-h-80 divide-y divide-line overflow-y-auto">
            {props.reviews.map((review, index) => (
                <li key={index} className="py-3">
                    <StarRating rating={review.rating} />
                    <p className="mt-1">{review.comment}</p>
                    <small className="text-stone">
                        {review.reviewerName},{' '}
                        {new Date(review.date).toLocaleDateString('en-CA', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                        })}
                    </small>
                </li>
            ))}
        </ul>
    );
};

export default ReviewsTab;