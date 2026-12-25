import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { searchDocs, semanticSearch } from "../utils/api";

export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState("");
  const [mode, setMode] = useState("text"); // "text" | "semantic"

  const navigate = useNavigate();
  const location = useLocation();

  // Read query param (e.g., /search?q=React&mode=semantic)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get("q") || "";
    const m = params.get("mode") || "text";

    setQuery(q);
    setMode(m);

    if (q) {
      handleSearch(q, m);
    }
  }, [location.search]);

  const handleSearch = async (q, m = "text") => {
    setLoading(true);
    setNotice("");
    try {
      let res;
      if (m === "semantic") {
        res = await semanticSearch(q);
        setResults(res.data?.items || []);
        setNotice(res.data?.error || "");
      } else {
        res = await searchDocs(q);
        setResults(res.data || []);
      }
    } catch (err) {
      console.error("Search failed:", err);
      setNotice("Search failed. Check that the server is running.");
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Search Documents</h1>
        <button
          onClick={() => navigate("/dashboard")}
          className="btn outline"
        >
          Back
        </button>
      </div>

      {/* Input */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Enter search term..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && navigate(`/search?q=${encodeURIComponent(query)}&mode=text`)}
          className="flex-1 p-2 border rounded"
        />
        <button
          onClick={() => navigate(`/search?q=${encodeURIComponent(query)}&mode=text`)}
          className="btn"
        >
          Text Search
        </button>

        <button
          onClick={() => navigate(`/search?q=${encodeURIComponent(query)}&mode=semantic`)}
          disabled={!query.trim()}
          className="btn brass"
        >
          AI search
        </button>
      </div>

      {/* Results */}
      {loading ? (
        <p>Searching...</p>
      ) : results.length === 0 ? (
        <p>{notice || "No documents found."}</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {results.map((doc, i) =>
            mode === "semantic" ? (
              <div
                key={i}
                className="card"
              >
                <h2 className="text-lg font-semibold">{doc.title}</h2>
                <p className="text-gray-600 mt-2">{doc.reason}</p>
              </div>
            ) : (
              <div
                key={doc._id}
                className="card"
              >
                <h2 className="text-lg font-semibold">{doc.title}</h2>
                <p className="text-gray-600 mt-2 line-clamp-3">{doc.summary}</p>

                {/* Tags */}
                <div className="mt-2 flex flex-wrap gap-2">
                  {doc.tags?.map((tag, j) => (
                    <span
                      key={j}
                      onClick={() =>
                        navigate(`/search?q=${encodeURIComponent(tag)}&mode=text`)
                      }
                      className="tag"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}
