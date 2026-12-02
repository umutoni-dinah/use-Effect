import { api } from "./client"

export async function fetchProducts({ category, limit = 12, skip = 0, signal } = {}) {
  const path = category ? `/products/category/${encodeURIComponent(category)}` : "/products";
  const { data } = await api.get(path, { params: { limit, skip }, signal })
  return data                  // { products, total, skip, limit }
}

export async function fetchProduct(id, { signal } = {}) {
  const { data } = await api.get(`/products/${id}`, { signal })
  return data
}

export async function fetchCategories({ signal } = {}) {
  const { data } = await api.get("/products/category-list", { signal })
  return data
}

export async function fetchProductsByCategory(category, options = {}) {
  return fetchProducts({ ...options, category });
}

export async function searchProducts(query, { limit = 12, skip = 0, signal } = {}) {
  const { data } = await api.get("/products/search", { params: { q: query, limit, skip }, signal });
  return data;
}

export async function createProduct(product) {
  const { data } = await api.post("/products/add", product)
  return data
}

export async function deleteProduct(id) {
  const { data } = await api.delete(`/products/${id}`);
  return data;
}
