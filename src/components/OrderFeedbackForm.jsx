import { useState } from "react";
import InteractiveStarRating from "./InteractiveStarRating";

/**
 * Order feedback form - rating + optional text, submit only when star or text filled
 */
export default function OrderFeedbackForm({ orderId, userId, orderItems, onSubmit }) {
  const [rating, setRating] = useState(0);
  const [feedbackText, setFeedbackText] = useState("");

  const canSubmit = rating >= 1 || feedbackText.trim().length > 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    onSubmit({ orderId, userId, rating, feedbackText: feedbackText.trim(), orderItems });
    setRating(0);
    setFeedbackText("");
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4 pt-4 border-t border-border">
      <p className="text-sm font-medium text-textDark mb-2">Rate your experience (optional)</p>
      <div className="flex flex-col gap-3">
        <InteractiveStarRating value={rating} onChange={setRating} />
        <textarea
          value={feedbackText}
          onChange={(e) => setFeedbackText(e.target.value)}
          placeholder="Share your experience (optional)"
          rows={3}
          className="w-full px-4 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary bg-background text-sm resize-none transition-all"
        />
        {canSubmit && (
          <button
            type="submit"
            className="self-start px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-all duration-300"
          >
            Submit Feedback
          </button>
        )}
      </div>
    </form>
  );
}
