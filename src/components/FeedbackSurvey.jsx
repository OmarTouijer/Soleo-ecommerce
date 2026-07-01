import { useState } from "react";

function FeedbackSurvey({ onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [rating, setRating] = useState("5");
  const [ease, setEase] = useState("Very easy");
  const [comment, setComment] = useState("");
  const [shopAgain, setShopAgain] = useState(true);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="feedback-modal"
        role="dialog"
        aria-modal="true"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close survey"
        >
          ×
        </button>

        {!submitted ? (
          <>
            <p className="eyebrow">Feedback</p>
            <h2>How was your Soleo experience?</h2>
            <p>
              Your feedback helps us make shoe shopping easier, clearer, and
              more enjoyable.
            </p>

            <form className="feedback-form" onSubmit={handleSubmit}>
              <label>
                Rating
                <select
                  value={rating}
                  onChange={(event) => setRating(event.target.value)}
                >
                  <option value="5">5 - Excellent</option>
                  <option value="4">4 - Good</option>
                  <option value="3">3 - Okay</option>
                  <option value="2">2 - Difficult</option>
                  <option value="1">1 - Poor</option>
                </select>
              </label>

              <label>
                How easy was it to find what you were looking for?
                <select
                  value={ease}
                  onChange={(event) => setEase(event.target.value)}
                >
                  <option>Very easy</option>
                  <option>Easy</option>
                  <option>Neutral</option>
                  <option>Difficult</option>
                </select>
              </label>

              <label>
                Share a quick comment
                <textarea
                  value={comment}
                  onChange={(event) => setComment(event.target.value)}
                  placeholder="Tell us what worked well or what could be improved."
                  rows="4"
                />
              </label>

              <label className="survey-checkbox">
                <input
                  type="checkbox"
                  checked={shopAgain}
                  onChange={(event) => setShopAgain(event.target.checked)}
                />
                <span>I would shop here again</span>
              </label>

              <div className="modal-actions survey-actions">
                <button type="submit" className="primary-btn">
                  Submit Feedback
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="feedback-thanks">
            <h2>Thanks for your feedback!</h2>
            <p>Your response has been submitted.</p>
            <button type="button" className="primary-btn" onClick={onClose}>
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default FeedbackSurvey;
