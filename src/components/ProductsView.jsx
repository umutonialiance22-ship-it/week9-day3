import { useState } from "react"
import { ErrorBoundary } from "react-error-boundary"
import { useProducts } from "../features/products/queries"
import ProductGridSkeleton from "./ProductGridSkeleton"
import ErrorState from "./ErrorState"
import EmptyState from "./EmptyState"
import Spinner from "./Spinner"
import ReviewsWidget from "./ReviewsWidget"
import WidgetFallback from "./WidgetFallback"
import ProductDetails from "./ProductDetails"
import AddProductForm from "./AddProductForm"
import { useDelayedFlag } from "../hooks/useDelayedFlag"

const categories = ["all", "smartphones", "laptops", "fragrances", "groceries"]

export default function ProductsView() {
  const [category, setCategory] = useState("all")
  const [query, setQuery] = useState("")
  const [selectedId, setSelectedId] = useState(null)

  const { data, status, error, refetch, isFetching } = useProducts({ category, query })

  const showSpinner = useDelayedFlag(isFetching, 300)
  const productCount = data?.products?.length ?? 0

  function clearFilters() {
    setCategory("all")
    setQuery("")
  }

  let statusMessage = ""
  if (status === "pending") statusMessage = "Loading products…"
  else if (status === "error" && !data) statusMessage = "Failed to load products"
  else if (data && productCount === 0) statusMessage = "No results"
  else if (data) statusMessage = `${productCount} products loaded`

  let content

  if (status === "pending") {
    content = <ProductGridSkeleton />
  } else if (status === "error" && !data) {
    content = <ErrorState error={error} onRetry={refetch} title="Couldn't load products" />
  } else if (productCount === 0) {
    content = (
      <EmptyState
        icon="🔍"
        title={`No products match "${query || category}"`}
        description="Try a different spelling or remove some filters."
        action={
          <button onClick={clearFilters} className="rounded-lg border px-4 py-2 hover:bg-slate-100">
            Clear filters
          </button>
        }
      />
    )
  } else {
    content = (
      <>
        {status === "error" && (
          <p role="alert" className="mb-3 rounded bg-yellow-50 p-3 text-sm text-yellow-800">
            ⚠️ Couldn't refresh. Showing saved results.
          </p>
        )}
        <div
          aria-busy={isFetching}
          className={`product-grid transition-opacity ${
            isFetching ? "opacity-60" : "opacity-100"
          }`}
        >
          {data.products.map((p) => (
            <button
              key={p.id}
              onClick={() => setSelectedId(p.id)}
              className="product-card"
              aria-label={`View ${p.title}`}
            >
              <div className="product-image-wrap">
                <img src={p.thumbnail} alt="" className="product-image" loading="lazy" />
                <span className="product-tag">{p.category || "Everyday edit"}</span>
              </div>
              <div className="product-info">
                <h3 className="product-title">{p.title}</h3>
                <p className="product-description">{p.description}</p>
                <div className="product-card-footer">
                  <span className="product-price">${Number(p.price).toFixed(2)}</span>
                  <span className="product-rating"><span>★</span> {p.rating ?? "4.8"}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </>
    )
  }

  return (
    <main className="store-shell">
      <header className="store-header">
        <a className="brand-lockup" href="#" aria-label="Folio home" onClick={(event) => {
          event.preventDefault()
          clearFilters()
          setSelectedId(null)
        }}>
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" width="21" height="21">
              <path d="M5 18.5 12 5l7 13.5h-4L12 12l-3 6.5H5Z" fill="currentColor" />
              <path d="M10 18.5h9" stroke="#BBD0B4" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </span>
          <span className="brand-name">folio</span>
        </a>
        <div className="header-note"><span className="live-dot" /> Thoughtful finds, delivered simply</div>
      </header>

      <section className="hero-panel">
        <div className="hero-copy">
          <span className="eyebrow">A little more considered</span>
          <h1 className="hero-title">Good things.<br />Well chosen.</h1>
          <p className="hero-description">
            Everyday pieces with a little extra thought behind them. Find something you’ll love keeping around.
          </p>
          <button className="hero-cta" onClick={() => {
            clearFilters()
            document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" })
          }}>
            Explore the collection <span aria-hidden="true">→</span>
          </button>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-orbit" />
          <div className="hero-product">✿</div>
          <div className="floating-note">A fresh edit for everyday life</div>
        </div>
      </section>

      <section id="catalog" className="catalog-section">
        <div className="catalog-heading">
          <div>
            <span className="eyebrow">The collection</span>
            <h2 className="section-title">Find your next favorite</h2>
            <p className="section-subtitle">A few good things to make every day feel a little better.</p>
          </div>
          <span className="catalog-meta">{productCount > 0 ? `${productCount} considered finds` : "A considered collection"}</span>
        </div>

        <div className="catalog-controls">
          <label className="search-wrap">
            <svg className="search-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.7" />
              <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
            <input
              aria-label="Search products"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search the collection"
              className="search-input"
            />
          </label>
          <select
            aria-label="Filter by category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="category-select"
          >
            {categories.map((c) => (
              <option key={c} value={c}>{c === "all" ? "All categories" : c}</option>
            ))}
          </select>
          {isFetching && data && <span className="refresh-pill">Updating collection…</span>}
          {showSpinner && <Spinner />}
        </div>

        <p aria-live="polite" className="sr-only">{statusMessage}</p>
        {selectedId && (
          <ProductDetails id={selectedId} onClose={() => setSelectedId(null)} onSelect={setSelectedId} />
        )}
        {content}
      </section>

      <section className="community-section" aria-label="More from Folio">
        <div className="community-card">
          <span className="eyebrow">Have something in mind?</span>
          <h2 className="community-title">Add a good find</h2>
          <p className="community-copy">Save a product to your collection and see it appear with the rest of the edit.</p>
          <AddProductForm />
        </div>
        <ErrorBoundary FallbackComponent={WidgetFallback} onError={(err) => console.error(err)}>
          <ReviewsWidget />
        </ErrorBoundary>
      </section>

      <footer className="store-footer">
        <span>folio — a little more considered</span>
        <span>Good things for everyday life.</span>
      </footer>
    </main>
  )
}