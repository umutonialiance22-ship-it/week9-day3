import { useCreateProduct } from "../features/products/queries"

export default function AddProductForm() {
  const mutation = useCreateProduct()

  function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const values = Object.fromEntries(new FormData(form))

    mutation.mutate(
      {
        title: values.title,
        price: Number(values.price),
        thumbnail: "https://placehold.co/400x400?text=New",
      },
      { onSuccess: () => form.reset() }
    )
  }

  return (
    <form onSubmit={handleSubmit} className="add-product-form max-w-md space-y-3 rounded-xl border bg-white p-4">
      <h2 className="font-semibold">Add product</h2>

      <label className="block text-sm">
        Title
        <input name="title" required className="mt-1 w-full rounded-lg border px-3 py-2" />
      </label>

      <label className="block text-sm">
        Price
        <input name="price" type="number" min="0" required className="mt-1 w-full rounded-lg border px-3 py-2" />
      </label>

      <button
        type="submit"
        disabled={mutation.isPending}
        className="rounded-lg bg-slate-900 px-4 py-2 text-white disabled:opacity-60"
      >
        {mutation.isPending ? "Saving…" : "Add product"}
      </button>

      {mutation.isError && (
        <p role="alert" className="text-sm text-red-600">
          Couldn't add the product. Please try again.
        </p>
      )}
      {mutation.isSuccess && (
        <p role="status" className="text-sm text-green-700">
          Added "{mutation.data.title}"
        </p>
      )}
    </form>
  )
}