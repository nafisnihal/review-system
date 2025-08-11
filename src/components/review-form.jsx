"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PenTool, Sparkles, Star } from "lucide-react";
import { useState } from "react";

export default function ReviewForm({ addReview }) {
  const [formData, setFormData] = useState({
    shopName: "",
    reviewText: "",
    rating: "",
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (formData.shopName.length < 2) {
      newErrors.shopName = "Shop name must be at least 2 characters.";
    }

    if (formData.reviewText.length < 10) {
      newErrors.reviewText = "Review must be at least 10 characters.";
    }

    if (formData.reviewText.length > 500) {
      newErrors.reviewText = "Review must not be longer than 500 characters.";
    }

    if (!formData.rating) {
      newErrors.rating = "Please select a rating.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      const reviewWithDate = {
        ...formData,
        datetime: new Date().toISOString(),
      };
      if (addReview) {
        addReview(reviewWithDate);
      }
      setFormData({ shopName: "", reviewText: "", rating: "" });
    }
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const StarRating = ({ value, onValueChange }) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onValueChange(star.toString())}
            className="cursor-pointer transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-0 rounded p-1"
            aria-label={`Rate ${star} star${star !== 1 ? "s" : ""}`}
          >
            <Star
              className={`h-6 w-6 transition-colors ${
                Number.parseInt(value) >= star
                  ? "fill-amber-400 text-amber-400"
                  : "text-gray-400 hover:text-amber-200"
              }`}
            />
          </button>
        ))}
      </div>
    );
  };

  const getCharCountColor = (count) => {
    if (count < 10) return "text-red-500";
    if (count > 450) return "text-amber-500";
    return "text-green-500";
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <Card className="relative overflow-hidden bg-gradient-to-br from-white via-gray-50/50 to-white border-0 shadow-lg hover:shadow-xl transition-all duration-500">
        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5" />

        <CardHeader className="relative">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <PenTool className="h-5 w-5 text-white" />
            </div>
            <div>
              <CardTitle className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Write a Review
              </CardTitle>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary" className="text-xs px-2 py-0.5">
                  Verified Form
                </Badge>
                <Sparkles className="h-3 w-3 text-amber-400" />
              </div>
            </div>
          </div>
          <CardDescription className="text-gray-600">
            Share your experience and help others make informed decisions.
          </CardDescription>
        </CardHeader>

        <CardContent className="relative">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label
                htmlFor="shopName"
                className="text-sm font-semibold text-gray-700"
              >
                Shop Name
              </Label>
              <Input
                id="shopName"
                type="text"
                placeholder="Enter the shop name"
                value={formData.shopName}
                onChange={(e) => handleInputChange("shopName", e.target.value)}
                className="border-gray-200 focus:border-blue-400 focus:ring-blue-400/20 transition-all duration-200"
              />
              {errors.shopName && (
                <p className="text-sm font-medium text-red-500 flex items-center gap-1">
                  <span className="w-1 h-1 bg-red-500 rounded-full"></span>
                  {errors.shopName}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label
                  htmlFor="reviewText"
                  className="text-sm font-semibold text-gray-700"
                >
                  Review Text
                </Label>
                <span
                  className={`text-xs font-medium ${getCharCountColor(
                    formData.reviewText.length
                  )}`}
                >
                  {formData.reviewText.length}/500
                </span>
              </div>
              <Textarea
                id="reviewText"
                placeholder="Share your experience with this shop..."
                value={formData.reviewText}
                onChange={(e) =>
                  handleInputChange("reviewText", e.target.value)
                }
                className="h-[120px] resize-none border-gray-200 focus:border-blue-400 focus:ring-blue-400/20 transition-all duration-200"
              />
              {errors.reviewText && (
                <p className="text-sm font-medium text-red-500 flex items-center gap-1">
                  <span className="w-1 h-1 bg-red-500 rounded-full"></span>
                  {errors.reviewText}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="rating"
                className="text-sm font-semibold text-gray-700"
              >
                Rating
              </Label>
              <div className="flex items-center gap-4">
                <StarRating
                  value={formData.rating}
                  onValueChange={(val) => handleInputChange("rating", val)}
                />
                {formData.rating && (
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-gray-900">
                      {formData.rating}.0
                    </span>
                    <Badge
                      className={`text-xs px-2 py-0.5 ${
                        formData.rating >= 4
                          ? "bg-emerald-500 hover:bg-emerald-500"
                          : formData.rating >= 3
                          ? "bg-amber-500 hover:bg-amber-500"
                          : "bg-red-500 hover:bg-red-500"
                      }`}
                    >
                      {formData.rating >= 4
                        ? "Excellent"
                        : formData.rating >= 3
                        ? "Good"
                        : "Poor"}
                    </Badge>
                  </div>
                )}
              </div>

              {errors.rating && (
                <p className="text-sm font-medium text-red-500 flex items-center gap-1">
                  <span className="w-1 h-1 bg-red-500 rounded-full"></span>
                  {errors.rating}
                </p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full mt-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 rounded-lg transition-all duration-200 transform hover:scale-[1.02] shadow-lg hover:shadow-xl cursor-pointer"
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Submit Review
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
