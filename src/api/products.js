const BASE = "https://dummyjson.com/products"

async function request(url, options = {}) {
  const res = await fetch(url, options)
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`)
  }
  return res.json()
}

export function fetchProducts({ category = "all", query = "", signal } = {}) {
  let url = `${BASE}?limit=12`

  if (query) {
    url = `${BASE}/search?q=${encodeURIComponent(query)}`
  } else if (category !== "all") {
    url = `${BASE}/category/${category}`
  }

  return request(url, { signal })
}

export function fetchProduct(id, { signal } = {}) {
  return request(`${BASE}/${id}`, { signal })
}

export function fetchProductsByCategory(category, { signal } = {}) {
  return request(`${BASE}/category/${category}?limit=4`, { signal })
}

export function createProduct(newProduct) {
  return request(`${BASE}/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newProduct),
  })
}