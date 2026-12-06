import { useState } from "react";

export default function Reviews() {
  const [shouldCrash, setShouldCrash] = useState(false);

  // The checkbox updates state; this next render throws "boom".
  if (shouldCrash) {
    throw new Error("boom");
  }

  return (
    <section className="my-4 rounded border p-4">
      <h2 className="text-xl font-bold">Reviews</h2>
      <p className="my-2">Customer reviews will appear here.</p>

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          onChange={(event) => setShouldCrash(event.target.checked)}
        />
        Crash this widget to test its error boundary
      </label>
    </section>
  );
}