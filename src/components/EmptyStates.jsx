export function NoResultsState({ query, onClear }) {
  return (
    <section role="status"  aria-live="polite" className="my-8 rounded-md bg-gray-100 p-8 text-center">
      <h2 className="text-xl font-bold">No products found</h2>
      <p className="my-2">
        We couldn’t find products matching “{query}”.
      </p>
      <button
        type="button"
        onClick={onClear}
        className="rounded bg-green-700 px-4 py-2 text-white"
      >
        Clear search
      </button>
    </section>
  );
}

export function EmptyCartState({ onContinueShopping }) {
  return (
    <section role="status" className="my-8 rounded-md bg-gray-100 p-8 text-center">
      <h2 className="text-xl font-bold">Your cart is empty</h2>
      <p className="my-2">Add a product when you find something you like.</p>
      {onContinueShopping && (
        <button
          type="button"
          onClick={onContinueShopping}
          className="rounded bg-green-700 px-4 py-2 text-white"
        >
          Continue shopping
        </button>
      )}
    </section>
  );
}

export function AllOrdersDeliveredState() {
  return (
    <section role="status" className="my-8 rounded-md bg-green-50 p-8 text-center">
      <h2 className="text-xl font-bold">All orders delivered</h2>
      <p className="my-2">You’re all caught up. There are no orders to track.</p>
    </section>
  );
}