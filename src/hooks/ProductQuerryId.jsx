import LoadingPage from "../pages/LoadingPage";
import ErrorPage from "../pages/ErrorPage";
import PageDetails from "../components/PageDetails";
import { useProduct } from "./useProduct";

export default function ProductQuerryId({ id }) {
  const { data: Product, status, error } = useProduct(id);

  if (status === "loading") return <LoadingPage layout="details" title="Loading Products">
        Please wait while we are Loading the products.
      </LoadingPage>
    

  if (status === "error") return <ErrorPage error={error} />;

  return (
    <>
    <PageDetails product={Product} />
    </>
  )
}
