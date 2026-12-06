export default function ErrorBoundaryFallback({
  error,
  resetErrorBoundary,
}) {
  return (
    <section role="alert" className="m-4 rounded border border-red-300 bg-red-50 p-4">
      <h2 className="font-bold text-red-800">
        This part of the app crashed
      </h2>
      <p className="my-2 text-red-700">{error.message}</p>
      <button
        type="button"
        onClick={resetErrorBoundary}
        className="rounded bg-red-700 px-4 py-2 text-white"
      >
        Try again
      </button>
    </section>
  );
}