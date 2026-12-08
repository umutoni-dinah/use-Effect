import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { createProduct, deleteProduct } from "../api/product";
import { useProducts } from "../hooks/useProducts";
import { useFetchCategories } from "../hooks/userFetchCategories";
import ProductsPage from "../components/ProductsPage";
import LoadingPage from "./LoadingPage";
import { useDelayedFlag } from "../hooks/useDelayedFlag";
import ErrorState from "../components/ErrorState";
import { NoResultsState } from "../components/EmptyStates";
const PAGE_SIZE = 12;

export default function HomePage() {
  const [params, setParams] = useSearchParams();
  const category = params.get("category") || "";
  const page = Math.max(1, Number(params.get("page")) || 1);
  const [search, setSearch] = useState("");
  const categoriesState = useFetchCategories();
  const { status, data, error, isFetching, retry } = useProducts({
    category: category || undefined,
    query: search,
    limit: PAGE_SIZE,
    skip: (page - 1) * PAGE_SIZE,
  });
  const showProductSkeleton = useDelayedFlag(status === "loading", 200);
  const [products, setProducts] = useState([]);
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (data) setProducts(data.products);
  }, [data]);

  function updateParams(nextCategory, nextPage = 1) {
    const next = new URLSearchParams(params);
    if (nextCategory) next.set("category", nextCategory);
    else next.delete("category");
    if (nextPage > 1) next.set("page", String(nextPage));
    else next.delete("page");
    setParams(next);
  }

  async function addProduct(event) {
    event.preventDefault();

    const form = event.currentTarget;
    setFormError("");
    setSaving(true);

    const values = Object.fromEntries(new FormData(form));

    try {
      const created = await createProduct({
        ...values,
        price: Number(values.price),
      });

      setProducts((current) => [created, ...current]);
      form.reset();
    } catch (err) {
      setFormError(err.message || "Could not add product.");
    } finally {
      setSaving(false);
    }
  }

  async function removeProduct(id) {
    const previous = products;
    setProducts((current) => current.filter((item) => item.id !== id));
    try {
      await deleteProduct(id);
    } catch (err) {
      setProducts(previous);
      setFormError(`Delete failed; the product was restored. ${err.message}`);
    }
  }

  const totalPages = Math.max(1, Math.ceil((data?.total || 0) / PAGE_SIZE));
  return (
    <main className="mx-auto w-full max-w-7xl p-4">
      <h1 className="mb-4 text-2xl font-bold">Mini shop</h1>
      <form
        onSubmit={addProduct}
        className="mb-6 flex flex-wrap items-end gap-3 rounded bg-gray-100 p-4"
      >
        <label className="grid gap-1">
          Product name
          <input
            name="title"
            required
            className="rounded border bg-white p-2"
          />
        </label>
        <label className="grid gap-1">
          Price
          <input
            name="price"
            type="number"
            min="0"
            step="0.01"
            required
            className="rounded border bg-white p-2"
          />
        </label>
        <button
          disabled={saving}
          className="rounded bg-green-700 px-4 py-2 text-white disabled:opacity-50"
        >
          {saving ? "Adding…" : "Add product"}
        </button>
        {formError && (
          <p role="alert" className="basis-full text-red-700">
            {formError}
          </p>
        )}
      </form>
      <label className="mb-4 block max-w-lg">
        <span className="mb-1 block">Search products</span>
        <input
          type="search"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            if (page !== 1) updateParams(category, 1);
          }}
          placeholder="Try a product name"
          className="w-full rounded border bg-white p-2"
        />
      </label>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <label>
          Category{" "}
          <select
            value={category}
            onChange={(e) => updateParams(e.target.value)}
            className="rounded border bg-white p-2"
          >
            <option value="">All categories</option>
            {(categoriesState.data || []).map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <span>
          Page {page} of {totalPages}
        </span>
        <button
          disabled={page <= 1}
          onClick={() => updateParams(category, page - 1)}
          className="rounded border px-3 py-1 disabled:opacity-40"
        >
          Previous
        </button>
        <button
          disabled={page >= totalPages}
          onClick={() => updateParams(category, page + 1)}
          className="rounded border px-3 py-1 disabled:opacity-40"
        >
          Next
        </button>
      </div>
      {status === "loading" && showProductSkeleton && (
        <LoadingPage layout="products" title="Loading products…" />
      )}
      {status === "error" && (
        <ErrorState message={error?.message} onRetry={retry} />
      )}
      {status === "success" && data.products.length === 0 ? (
        <NoResultsState query={search} onClear={() => setSearch("")} />
      ) : (
        status === "success" && (
          <div
            className={`transition-opacity duration-200 ${
              isFetching ? "opacity-50" : "opacity-100"
            }`}
            aria-busy={isFetching}
          >
            {isFetching && (
              <p role="status" className="sr-only">
                Updating products…
              </p>
            )}

            {error && <ErrorState message={error.message} onRetry={retry} />}

            <ProductsPage
              products={{ ...data, products }}
              onDelete={removeProduct}
            />
          </div>
        )
      )}
    </main>
  );
}
