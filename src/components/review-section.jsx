import { useEffect, useState } from "react";
import ReviewsDisplay from "./review-display";
import ReviewForm from "./review-form";
import { Input } from "./ui/input";

export default function ReviewSection() {
  const [reviews, setReviews] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem("reviews");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setReviews(parsed);
        }
      } catch {}
    }
  }, []);

  const addReview = (review) => {
    const updated = [review, ...reviews];
    setReviews(updated);
    localStorage.setItem("reviews", JSON.stringify(updated));
  };

  const deleteReview = (index) => {
    const updated = reviews.filter((_, i) => i !== index);
    setReviews(updated);
    localStorage.setItem("reviews", JSON.stringify(updated));
  };

  const filteredReviews = search.trim()
    ? reviews.filter((r) =>
        r.shopName.toLowerCase().includes(search.trim().toLowerCase())
      )
    : reviews;

  return (
    <div>
      <ReviewForm addReview={addReview} />
      {reviews.length > 0 && (
        <Input
          type="text"
          placeholder="Search by shop name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-lg mx-auto p-6 mt-5 focus:outline-none focus:ring-0"
        />
      )}
      <ReviewsDisplay reviews={filteredReviews} onDelete={deleteReview} />
    </div>
  );
}
