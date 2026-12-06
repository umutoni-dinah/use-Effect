export default function ErrorState({
  message = "We couldn’t load the products.",
  onRetry,
}) {
  return (
    <section role="alert" className="my-6 rounded-md border border-red-300 bg-red-50 p-4">
      <h2 className="font-bold text-red-800">Something went wrong</h2>
      <p className="my-2 text-red-700">{message}</p>

      <button
        type="button"
        onClick={onRetry}
        className="rounded bg-red-700 px-4 py-2 text-white hover:bg-red-800"
      >
        Try again
      </button>
    </section>
  );
}