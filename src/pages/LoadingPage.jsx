import CatalogSkeleton from "../components/CatalogSkeleton";
import {
  ProductDetailsSkeleton,
  ProductGridSkeleton,
} from "../components/ProductSkeletons";

export default function LoadingPage({ layout, title }) {
  if (layout === "products") {
    return <ProductGridSkeleton />;
  }

  if (layout === "details") {
    return (
      <>
        <p role="status" className="sr-only">
          {title || "Loading product details"}
        </p>
        <ProductDetailsSkeleton />
      </>
    );
  }

  // Keep the existing category skeleton for the categories page.
  return <CatalogSkeleton layout={layout} title={title} />;
}