
// One Unique Item In The Cart
const CartItemRow = (props) => {
    const item = props.item;
    const subtotal = item.price * item.quantity;

    return (
        <tr className="border-b border-line">
            <td className="p-3">
                <button
                    onClick={() => props.handleDeleteClick(item)}
                    aria-label={`Remove ${item.title}`}
                    className="h-7 w-7 rounded-full border border-danger text-danger hover:bg-danger hover:text-white"
                >
                    X
                </button>
            </td>
            <td className="p-3">
                <div className="flex items-center gap-3">
                    <img src={item.thumbnail} alt={item.title} className="h-14 w-14 object-contain" />
                    {item.title}
                </div>
            </td>
            <td className="p-3">${item.price.toFixed(2)}</td>
            <td className="p-3">{item.quantity}</td>
            <td className="p-3 font-medium">${subtotal.toFixed(2)}</td>
        </tr>
    );
};

export default CartItemRow;