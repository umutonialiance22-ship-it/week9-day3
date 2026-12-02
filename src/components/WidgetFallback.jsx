export default function WidgetFallback({ resetErrorBoundary }) {
  return (
    <section role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4">
      <h2 className="font-semibold text-red-800">Reviews couldn't load</h2>
      <p className="mt-1 text-sm text-red-700">The rest of the page is still available.</p>
      {resetErrorBoundary && (
        <button
          type="button"
          onClick={resetErrorBoundary}
          className="mt-3 rounded-lg border border-red-300 px-3 py-2 text-sm"
        >
          Try again
        </button>
      )}
    </section>
  )
}
