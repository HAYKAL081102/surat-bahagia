import { useState } from "react";

export default function LoveCard() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [showEnvelope, setShowEnvelope] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);

  const openEnvelope = () => {
    setIsEnvelopeOpen(true);
    setTimeout(() => {
      setShowEnvelope(false);
      setCurrentSlide(1);
    }, 500);
  };

  const nextSlide = () => {
    setCurrentSlide(2);
  };

  return (
    <div
      className="min-h-screen w-full flex justify-center items-center overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)",
      }}
      data-testid="love-card-page"
    >
      {/* Envelope */}
      {showEnvelope && (
        <div
          className={`envelope ${isEnvelopeOpen ? "open" : ""}`}
          onClick={openEnvelope}
          data-testid="envelope"
        >
          <div className="hearts">
            <div
              className="heart"
              style={{ left: "10%", animationDelay: "0s" }}
            >
              <HeartIcon />
            </div>
            <div
              className="heart"
              style={{ left: "30%", animationDelay: "1s" }}
            >
              <SparkleHeartIcon />
            </div>
            <div
              className="heart"
              style={{ left: "50%", animationDelay: "2s" }}
            >
              <TwoHeartsIcon />
            </div>
            <div
              className="heart"
              style={{ left: "70%", animationDelay: "1.5s" }}
            >
              <GrowingHeartIcon />
            </div>
            <div
              className="heart"
              style={{ left: "90%", animationDelay: "0.5s" }}
            >
              <BeatingHeartIcon />
            </div>
          </div>
        </div>
      )}

      {/* Slide 1 - Quote */}
      <div
        className={`slide ${currentSlide === 1 ? "active" : ""}`}
        data-testid="slide-quote"
      >
        <div className="quote">
          "Cinta adalah ketika kebahagiaan orang lain lebih penting daripada
          kebahagiaanmu sendiri." - H. Jackson Brown Jr.
        </div>
        <button
          className="love-button"
          onClick={nextSlide}
          data-testid="button-next-slide"
        >
          Klik untuk Melanjutkan
        </button>
      </div>

      {/* Slide 2 - Love Message */}
      <div
        className={`slide love-slide ${currentSlide === 2 ? "active" : ""}`}
        data-testid="slide-love"
      >
        <h1 className="love-title">LOVE</h1>
        <div className="gift-message">
          Kamu dapat kado spesial! Semoga suka ya{" "}
          <SparkleHeartIcon className="inline-heart" />
        </div>
        <p className="love-text">
          Cinta sejati adalah tentang pengorbanan dan kebahagiaan bersama.
          Terima kasih telah menjadi bagian dari hidupku!
        </p>
      </div>
    </div>
  );
}

function HeartIcon({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      width="1em"
      height="1em"
    >
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

function SparkleHeartIcon({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      width="1em"
      height="1em"
    >
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      <circle cx="18" cy="5" r="1.5" fill="#fff" opacity="0.8" />
      <circle cx="20" cy="8" r="1" fill="#fff" opacity="0.6" />
    </svg>
  );
}

function TwoHeartsIcon({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      width="1em"
      height="1em"
    >
      <path
        d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3z"
        opacity="0.6"
        transform="translate(-2, -2) scale(0.8)"
      />
      <path
        d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3z"
        transform="translate(2, 2) scale(0.85)"
      />
    </svg>
  );
}

function GrowingHeartIcon({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      width="1em"
      height="1em"
    >
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      <path
        d="M12 17l-0.8-0.73C8 13.4 6 11.5 6 9.5 6 7.9 7.1 6.7 8.6 6.7c.9 0 1.7.4 2.4 1.1.7-.7 1.5-1.1 2.4-1.1C14.9 6.7 16 7.9 16 9.5c0 2-2 3.9-5.2 6.77L12 17z"
        fill="rgba(255,255,255,0.4)"
      />
    </svg>
  );
}

function BeatingHeartIcon({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      width="1em"
      height="1em"
    >
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}
