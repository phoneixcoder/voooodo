"use client";

import { useEffect, useRef, useState } from "react";

const ASSETS = {
  question: "https://media.giphy.com/media/3oriO0OEd9QIDdllqo/giphy.gif",
  celebrateMain: "https://media.giphy.com/media/26FLdmIp6wJr91JAI/giphy.gif",
  celebrateBg: "https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif",
};

export default function Home() {
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState<"loading" | "question" | "celebrate">(
    "loading"
  );

  const noBtnRef = useRef<HTMLButtonElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  // preload assets
  useEffect(() => {
    Object.values(ASSETS).forEach((src) => {
      if (src.endsWith(".mp3")) return;
      const img = new Image();
      img.src = src;
    });
  }, []);

  // loading simulation
  useEffect(() => {
    let timeout: NodeJS.Timeout;

    if (progress < 100) {
      timeout = setTimeout(() => {
        setProgress((p) => Math.min(p + Math.random() * 10 + 8, 100));
      }, 260);
    } else {
      setTimeout(() => setStage("question"), 500);
    }

    return () => clearTimeout(timeout);
  }, [progress]);

  // bounded NO button movement
  const escapeNoButton = () => {
    if (!noBtnRef.current) return;

    const btn = noBtnRef.current;
    const rect = btn.getBoundingClientRect();
    const padding = 20;

    const maxX = window.innerWidth - rect.width - padding;
    const maxY = window.innerHeight - rect.height - padding;

    btn.style.left = `${Math.random() * maxX}px`;
    btn.style.top = `${Math.random() * maxY}px`;
  };

  const handleYesClick = () => {
    setStage("celebrate");
    audioRef.current?.play().catch(() => {});
  };

  return (
    <div className="bg-pink-100 w-screen h-screen overflow-hidden relative">
      {stage === "loading" && (
        <div className="h-full flex flex-col items-center justify-center">
          <div className="w-1/2 h-6 rounded-full bg-pink-300 overflow-hidden">
            <div
              className="h-full bg-pink-600 transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-3 text-lg italic text-pink-700">
            Wait cutie! Good things take time to load...
          </p>
        </div>
      )}

      {stage === "question" && (
        <div className="h-full flex flex-col items-center justify-center text-center relative">
          <img
            src={ASSETS.question}
            className="w-56 mb-6 rounded-xl shadow-lg"
            alt="cute"
          />

          <h1 className="text-4xl font-bold text-pink-800 mb-12">
            Will you be my Valentine? 💖
          </h1>

          <button
            onClick={handleYesClick}
            className="px-10 py-4 bg-pink-600 text-white rounded-full text-xl font-semibold animate-heartbeat hover:scale-110 transition z-10"
          >
            YES 💘
          </button>

          <button
            ref={noBtnRef}
            onMouseMove={escapeNoButton}
            className="px-10 py-4 bg-pink-300 text-pink-800 rounded-full text-xl font-semibold fixed"
            style={{ left: "60%", top: "68%" }}
          >
            No 🙂
          </button>
        </div>
      )}

      {stage === "celebrate" && (
        <div className="relative h-full flex flex-col items-center justify-center text-center overflow-hidden">
          {/* background celebration gif */}
          <img
            src={ASSETS.celebrateBg}
            className="absolute inset-0 w-full h-full object-cover opacity-40"
            alt="celebration bg"
          />

          {/* party poppers */}
          <div className="absolute bottom-0 left-0 party-popper-left" />
          <div className="absolute bottom-0 right-0 party-popper-right" />

          {/* confetti */}
          {[...Array(30)].map((_, i) => (
            <span
              key={i}
              className="confetti"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random()}s`,
              }}
            />
          ))}

          {/* main gif */}
          <img
            src={ASSETS.celebrateMain}
            className="w-64 rounded-xl shadow-xl mb-6 z-10"
            alt="love"
          />

          <h1 className="text-5xl font-bold text-pink-700 mb-4 z-10 animate-scaleIn">
            I’m the luckiest person on Earth 💕
          </h1>

          <p className="text-xl italic text-pink-600 z-10">
            14th Feb ko date par chalna hai abh
          </p>
        </div>
      )}

      <style jsx>{`
        @keyframes heartbeat {
          0% { transform: scale(1); }
          30% { transform: scale(1.12); }
          50% { transform: scale(1); }
          70% { transform: scale(1.15); }
          100% { transform: scale(1); }
        }
        .animate-heartbeat {
          animation: heartbeat 1.4s infinite;
        }

        .party-popper-left,
        .party-popper-right {
          width: 120px;
          height: 120px;
          background: radial-gradient(circle, #ec4899 20%, transparent 60%);
          animation: popper 0.8s ease-out forwards;
        }

        .party-popper-left { transform-origin: bottom left; }
        .party-popper-right { transform-origin: bottom right; }

        @keyframes popper {
          from { transform: scale(0); opacity: 0; }
          to { transform: scale(1.4); opacity: 1; }
        }

        .confetti {
          position: absolute;
          top: -10px;
          width: 8px;
          height: 14px;
          background: #ec4899;
          animation: fall 2.5s linear infinite;
        }

        @keyframes fall {
          to {
            transform: translateY(110vh) rotate(360deg);
            opacity: 0;
          }
        }

        @keyframes scaleIn {
          from { transform: scale(0.85); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        .animate-scaleIn {
          animation: scaleIn 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}
