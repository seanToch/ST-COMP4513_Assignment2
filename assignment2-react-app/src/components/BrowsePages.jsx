
const BrowsePages = (props) => {
    // Creates Array With The Numbered Pages
    const pageNumbers = [];
    for (let i = 1; i <= props.totalPages; i++) {
        pageNumbers.push(i);
    }

    // If Not Enough Products For Multiple Pages
    if (props.totalPages <= 1) {
        return null;
    }

    //Returns Page Nav Buttons Calling the Page Change Function
    return (
        <nav className="mt-6 flex justify-center gap-2" aria-label="Pagination">
            <button
                onClick={() => props.onPageChange(props.currentPage - 1)}
                disabled={props.currentPage === 1}
                aria-label="Previous page"
                className="rounded-lg border border-line bg-white px-3 py-1 hover:bg-brand-light disabled:opacity-40"
            >
                &larr;
            </button>

            {pageNumbers.map(number => (
                <button
                    key={number}
                    onClick={() => props.onPageChange(number)}
                    className={number === props.currentPage ? 'rounded-lg border border-brand bg-brand px-3 py-1 text-white' : 'rounded-lg border border-line bg-white px-3 py-1 hover:bg-brand-light'}
                    aria-current={number === props.currentPage ? 'page' : undefined}
                >
                    {number}
                </button>
            ))}

            <button
                onClick={() => props.onPageChange(props.currentPage + 1)}
                disabled={props.currentPage === props.totalPages}
                aria-label="Next page"
                className="rounded-lg border border-line bg-white px-3 py-1 hover:bg-brand-light disabled:opacity-40"
            >
                &rarr;
            </button>
        </nav>
    );
};

export default BrowsePages;