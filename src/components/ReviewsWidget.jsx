import { useState } from "react"

export default function ReviewsWidget() {
  const [crash, setCrash] = useState(false)

  if (crash) {
    throw new Error("boom")
  }

  return (
    <section className="community-card reviews-card">
      <span className="eyebrow">Kind words</span>
      <h2 className="community-title">Good things, said simply.</h2>
      <p className="reviews-quote">“The kind of little upgrade that makes an ordinary day feel lovely.”</p>
      <p className="review-byline">Maya R. <span aria-label="5 out of 5 stars">· ★★★★★</span></p>
      <label className="crash-control">
        <input type="checkbox" onChange={(e) => setCrash(e.target.checked)} />
        Test the review card error state
      </label>
    </section>
  )
}