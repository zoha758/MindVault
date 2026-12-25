// src/components/VersionsModal.js
import { useEffect, useState } from "react";
import { getVersions } from "../utils/api";

export default function VersionsModal({ docId, onClose }) {
  const [versions, setVersions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!docId) return;
    const fetchVersions = async () => {
      try {
        const res = await getVersions(docId);
        setVersions(res.data.versions || []);
      } catch (err) {
        console.error("Error fetching versions:", err);
        alert("Failed to fetch versions");
      } finally {
        setLoading(false);
      }
    };
    fetchVersions();
  }, [docId]);

  if (!docId) return null;

  return (
    <div className="overlay">
      <div className="card modal">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Version History</h2>
          <button
            onClick={onClose}
            className="btn danger"
          >
            Close
          </button>
        </div>

        {loading ? (
          <p>Loading versions...</p>
        ) : versions.length === 0 ? (
          <p>No version history found.</p>
        ) : (
          <div className="space-y-4">
            {versions.map((v, i) => (
              <div key={i} className="card">
                <h3 className="font-semibold text-lg">{v.title}</h3>
                <p className="text-gray-700 mt-2">{v.summary}</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {v.tags.map((tag, j) => (
                    <span
                      key={j}
                      className="tag"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  Edited by: {v.editedBy?.name || "Unknown"} |{" "}
                  {new Date(v.editedAt).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
