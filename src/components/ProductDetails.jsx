import { useProduct, useRelatedProducts } from "../features/products/queries"
import ProductDetailsSkeleton from "./ProductDetailsSkeleton"
import ErrorState from "./ErrorState"

export default function ProductDetails({ id, onClose, onSelect }) {
  const { data: product, isPending, isError, error, refetch } = useProduct(id)
  const { data: related, isPending: relatedPending } = useRelatedProducts(product?.category)

  if (isPending) return <ProductDetailsSkeleton />
  if (isError) return <ErrorState error={error} onRetry={refetch} title="Couldn't load product" />

  const moreProducts = related ? related.products.filter((p) => p.id !== product.id) : []

  return (
    <section className="detail-panel rounded-xl border bg-white p-6 shadow">
      <button onClick={onClose} className="mb-4 text-sm underline">← Back to collection</button>

      <div className="grid gap-6 md:grid-cols-2">
        <img src={product.thumbnail} alt={product.title} className="aspect-square w-full rounded-xl bg-slate-100 object-cover" />
        <div>
          <h2 className="text-2xl font-semibold">{product.title}</h2>
          <p className="mt-1 text-slate-600">${product.price}</p>
          <p className="mt-3 text-sm text-slate-700">{product.description}</p>
          <p className="mt-3 text-xs uppercase tracking-wide text-slate-500">{product.category}</p>
        </div>
      </div>

      <h3 className="mt-6 font-semibold">More from this category</h3>
      {relatedPending ? (
        <p className="mt-2 text-sm text-slate-500">Loading more…</p>
      ) : (
        <div className="mt-2 grid grid-cols-2 gap-3 md:grid-cols-4">
          {moreProducts.map((p) => (
            <button
              key={p.id}
              onClick={() => onSelect(p.id)}
              className="rounded-lg border p-2 text-left text-sm hover:bg-slate-50"
            >
              <img src={p.thumbnail} alt={p.title} className="aspect-square w-full rounded bg-slate-100 object-cover" />
              <p className="mt-1 font-medium">{p.title}</p>
            </button>
          ))}
        </div>
      )}
    </section>
  )
}