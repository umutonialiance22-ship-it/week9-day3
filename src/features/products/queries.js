import {
  keepPreviousData,
  queryOptions,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query"
import * as api from "../../api/products"

export const productKeys = {
  all: ["products"],
  lists: () => [...productKeys.all, "list"],
  list: (filters) => [...productKeys.lists(), filters],
  detail: (id) => [...productKeys.all, "detail", id],
  related: (category) => [...productKeys.all, "related", category],
}

export const productQueries = {
  list: (filters) =>
    queryOptions({
      queryKey: productKeys.list(filters),
      queryFn: ({ signal }) => api.fetchProducts({ ...filters, signal }),
    }),
  detail: (id) =>
    queryOptions({
      queryKey: productKeys.detail(id),
      queryFn: ({ signal }) => api.fetchProduct(id, { signal }),
    }),
  related: (category) =>
    queryOptions({
      queryKey: productKeys.related(category),
      queryFn: ({ signal }) => api.fetchProductsByCategory(category, { signal }),
    }),
}

export function useProducts(filters) {
  return useQuery({
    ...productQueries.list(filters),
    placeholderData: keepPreviousData,
  })
}

export function useProduct(id) {
  return useQuery({
    ...productQueries.detail(id),
    enabled: id != null,
  })
}

export function useRelatedProducts(category) {
  return useQuery({
    ...productQueries.related(category),
    enabled: Boolean(category),
  })
}

export function useCreateProduct() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: api.createProduct,
    onSuccess: (created) => {
      queryClient.setQueriesData({ queryKey: productKeys.lists() }, (old) => {
        if (!old) return old
        return { ...old, products: [created, ...old.products] }
      })
    },
  })
}