import { useEffect, useState } from "react";
import axios from "axios";
import { fetchProducts } from "../api/product";

export function useProducts({ category, limit = 12, skip = 0 } = {}) {
  const [retryCount, setRetryCount] = useState(0);
  const requestKey = JSON.stringify({
    category: category || "",
    limit,
    skip,
    retryCount,
  });

  const [state, setState] = useState({
    status: "loading",
    data: null,
    error: null,
    settledKey: null,
  });

  useEffect(() => {
    const controller = new AbortController();

    fetchProducts({
      category,
      limit,
      skip,
      signal: controller.signal,
    })
      .then((data) => {
        if (controller.signal.aborted) return;

        setState({
          status: "success",
          data,
          error: null,
          settledKey: requestKey,
        });
      })
      .catch((error) => {
        if (
          controller.signal.aborted ||
          axios.isCancel(error) ||
          error.code === "ERR_CANCELED"
        ) {
          return;
        }

        setState((current) => ({
          status: current.data ? "success" : "error",
          data: current.data,
          error,
          settledKey: requestKey,
        }));
      });

    return () => controller.abort();
  }, [category, limit, skip, requestKey]);

  const isFetching = state.settledKey !== requestKey;
  const status =
    isFetching && !state.data ? "loading" : state.status;
  const error = state.settledKey === requestKey ? state.error : null;

  function retry() {
    setRetryCount((current) => current + 1);
  }

  return {
    status,
    data: state.data,
    error,
    isFetching,
    retry,
  };
}