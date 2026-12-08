import { useNavigate } from "react-router-dom";
import {
  EmptyCartState,
  AllOrdersDeliveredState,
} from "../components/EmptyStates";

export default function EmptyStatesPage() {
  const navigate = useNavigate();

  return (
    <main className="mx-auto w-full max-w-5xl p-4">
      <h1 className="mb-6 text-2xl font-bold">Empty-state examples</h1>

      <div className="grid gap-6 md:grid-cols-2">
        <EmptyCartState onContinueShopping={() => navigate("/")} />
        <AllOrdersDeliveredState />
      </div>
    </main>
  );
}