import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatDate, getInitials, getRatingInfo } from "@/lib/utils";
import { Calendar, Star, Trash2 } from "lucide-react";

export default function ReviewCard({ review, onDelete }) {
  const { datetime, rating, reviewText, shopName } = review;

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-4 w-4 ${
          index < rating ? "fill-amber-400 text-amber-400" : "text-gray-200"
        }`}
      />
    ));
  };

  const ratingInfo = getRatingInfo(rating);

  return (
    <Card className="group relative overflow-hidden bg-gradient-to-br from-white via-gray-50/50 to-white border-0 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <CardContent className="relative p-6 flex flex-col h-full min-h-[260px]">
        <div className="flex items-start gap-4 mb-4">
          <div className="relative">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm shadow-lg">
              {getInitials(shopName)}
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
          </div>

          {/* Shop info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-bold text-gray-900 truncate">{shopName}</h3>
              <Badge variant="secondary" className="text-xs px-2 py-0.5">
                Verified
              </Badge>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="flex gap-0.5">{renderStars(rating)}</div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-gray-900">
                  {rating}.0
                </span>
                <Badge
                  className={`text-xs px-2 py-0.5 ${ratingInfo.color} hover:${ratingInfo.color}`}
                >
                  {ratingInfo.text}
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Review text */}
        <div className="mb-4 flex-1 overflow-hidden">
          <p
            className="text-gray-700 leading-relaxed text-sm break-words overflow-hidden text-ellipsis"
            style={{
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              maxHeight: "4.5em",
              minHeight: "3em",
              whiteSpace: "normal",
            }}
            title={reviewText}
          >
            "{reviewText}"
          </p>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100 mt-auto">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Calendar className="h-3.5 w-3.5" />
            <span>{formatDate(datetime)}</span>
          </div>

          <div className="flex items-center gap-3">
            {onDelete && (
              <button
                className="ml-1 text-xs text-red-500 hover:underline cursor-pointer"
                onClick={onDelete}
                title="Delete review"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
