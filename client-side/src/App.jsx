import { useState } from "react";
import axios from "axios";

export default function App() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_BASE = import.meta.env.VITE_API_BASE_URL;

  const quotes = [
  {
    text: "Why do we fall, sir? So that we can learn to pick ourselves up.",
    speaker: "Alfred Pennyworth",
  },
  {
    text: "It's not who I am underneath, but what I do that defines me.",
    speaker: "Batman",
  },
  {
    text: "With great power comes great responsibility.",
    speaker: "Uncle Ben",
  },
  {
    text: "I am inevitable.",
    speaker: "Thanos",
  },
  {
    text: "I am Iron Man.",
    speaker: "Tony Stark",
  },
  {
    text: "Some men just want to watch the world burn.",
    speaker: "Alfred Pennyworth",
  },
  {
    text: "The hardest choices require the strongest wills.",
    speaker: "Thanos",
  },
  {
    text: "You either die a hero or live long enough to see yourself become the villain.",
    speaker: "Harvey Dent",
  },
  {
    text: "A hero can be anyone.",
    speaker: "Batman",
  },
  {
    text: "Whatever happens tomorrow, you must promise me one thing. That you will stay who you are.",
    speaker: "Erskine",
  },
];

  const randomQuote =
    quotes[Math.floor(Math.random() * quotes.length)];

  const isValidUrl = (value) => {
    try {
      new URL(value);
      return true;
    } catch {
      return false;
    }
  };

  const handleShorten = async () => {
    if (!isValidUrl(url)) {
      setError("Please enter a valid URL");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setShortUrl("");

      const response = await axios.post(
        `${API_BASE}/shorten`,
        {
          originalUrl: url,
        }
      );

      setShortUrl(response.data.data.shortUrl);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(shortUrl);
    alert("Copied to clipboard!");
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-3xl shadow-2xl p-5 sm:p-8">
        
        <div className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-3 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent break-words">
            SnapLink
          </h1>

          <p className="text-zinc-400 text-base sm:text-lg">
            Fast & clean URL shortener
          </p>
        </div>

        <div className="space-y-4">
          
          <input
            type="text"
            placeholder="Paste your long URL here..."
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);

              if (error) {
                setError("");
              }
            }}
            className="w-full p-4 text-sm sm:text-base rounded-2xl bg-zinc-800 border border-zinc-700 outline-none focus:ring-2 focus:ring-cyan-400 text-white placeholder:text-zinc-500"
          />

          <button
            onClick={handleShorten}
            disabled={!isValidUrl(url) || loading}
            className={`w-full p-4 rounded-2xl font-semibold text-base sm:text-lg transition-all duration-200 ${
              !isValidUrl(url) || loading
                ? "bg-zinc-700 cursor-not-allowed text-zinc-400"
                : "bg-cyan-500 hover:bg-cyan-400 text-black"
            }`}
          >
            {loading ? "Generating..." : "Shorten URL"}
          </button>

          {error && (
            <div className="bg-red-500/10 border border-red-500 text-red-300 p-4 rounded-2xl text-sm sm:text-base break-words">
              {error}
            </div>
          )}

          {shortUrl && (
            <div className="bg-zinc-800 border border-zinc-700 rounded-2xl p-4 sm:p-5 mt-6">
              
              <p className="text-zinc-400 mb-3 text-sm sm:text-base">
                Your Short URL
              </p>

              <div className="flex flex-col md:flex-row gap-3">
                
                <input
                  type="text"
                  value={shortUrl}
                  readOnly
                  className="flex-1 p-3 rounded-xl bg-black border border-zinc-700 text-cyan-300 text-sm sm:text-base"
                />

                <button
                  onClick={copyToClipboard}
                  className="w-full md:w-auto px-6 py-3 rounded-xl bg-green-500 hover:bg-green-400 text-black font-semibold transition-all"
                >
                  Copy
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="mt-10 border-t border-zinc-800 pt-6 text-center">
          
          <p className="text-zinc-300 italic text-sm sm:text-base leading-relaxed">
            "{randomQuote.text}"
          </p>

          <p className="mt-3 text-cyan-400 text-xs sm:text-sm font-semibold tracking-wide uppercase">
            — {randomQuote.speaker}
          </p>
        </div>
      </div>
    </div>
  );
}