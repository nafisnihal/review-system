import ReviewCard from "./review-card";

export default function ReviewsDisplay({ reviews, onDelete }) {
  const totalReviews = reviews.length;
  const avgRating =
    totalReviews > 0
      ? (
          reviews.reduce((sum, r) => sum + Number(r.rating), 0) / totalReviews
        ).toFixed(1)
      : "-";

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-4 text-center">
          <div className="text-2xl font-bold text-green-600">
            {totalReviews}
          </div>
          <div className="text-sm text-green-600/70">Total Reviews</div>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-4 text-center">
          <div className="text-2xl font-bold text-purple-600">{avgRating}</div>
          <div className="text-sm text-purple-600/70">Avg Rating</div>
        </div>
        <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-2xl p-4 text-center">
          <div className="text-2xl font-bold text-amber-600">24h</div>
          <div className="text-sm text-amber-600/70">Response Time</div>
        </div>
      </div>

      {/* Reviews Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reviews.length === 0 ? (
          <div className="col-span-full text-center text-gray-400 py-12">
            No reviews yet.
          </div>
        ) : (
          reviews.map((review, index) => (
            <ReviewCard
              key={index}
              review={review}
              onDelete={onDelete ? () => onDelete(index) : undefined}
            />
          ))
        )}
      </div>
    </div>
  );
}
