import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getDocs, deleteDoc, updateDoc } from "../utils/api";
import VersionsModal from "./VersionsModal";

export default function Dashboard() {
  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState("");
  const [tag, setTag] = useState("");
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const [versionsFor, setVersionsFor] = useState(null);
  const navigate = useNavigate();
  const me = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    getDocs()
      .then((res) => setDocs(res.data || []))
      .catch(() => setError("Could not load documents. Check that the server is running."))
      .finally(() => setLoading(false));
  }, []);

  const remove = async (doc) => {
    if (!window.confirm(`Delete “${doc.title}”? This cannot be undone.`)) return;
    try {
      await deleteDoc(doc._id);
      setDocs((all) => all.filter((d) => d._id !== doc._id));
    } catch {
      setError("Could not delete the document.");
    }
  };

  const regenerate = async (id, type) => {
    setBusy(id + type);
    setError("");
    try {
      const res = await updateDoc(id, { regenerate: type });
      setDocs((all) => all.map((d) => (d._id === id ? res.data : d)));
    } catch {
      setError(`Could not refresh the ${type}.`);
    } finally {
      setBusy("");
    }
  };

  const tags = [...new Set(docs.flatMap((d) => d.tags || []))].sort();
  const needle = query.trim().toLowerCase();
  const shown = docs.filter(
    (d) => (!tag || d.tags?.includes(tag)) && `${d.title} ${d.summary}`.toLowerCase().includes(needle)
  );
  const recent = docs
    .map((d) => ({ id: d._id, title: d.title, edit: d.versions?.[d.versions.length - 1] }))
    .filter((r) => r.edit)
    .sort((a, b) => new Date(b.edit.editedAt) - new Date(a.edit.editedAt))
    .slice(0, 5);

  return (
    <div className="dash">
      <div className="flex-1">
        {versionsFor && <VersionsModal docId={versionsFor} onClose={() => setVersionsFor(null)} />}
        <div className="flex flex-wrap justify-between items-center gap-4 mb-4">
          <h1>Documents</h1>
          <Link className="btn brass" to="/add">New document</Link>
        </div>
        <input className="filter" aria-label="Filter documents" placeholder="Filter by title or summary"
          value={query} onChange={(e) => setQuery(e.target.value)} />
        <div className="flex flex-wrap gap-2 mb-6">
          {["", ...tags].map((t) => (
            <button key={t} className={t === tag ? "tag chip on" : "tag chip"} aria-pressed={t === tag} onClick={() => setTag(t)}>
              {t ? `#${t}` : `All (${docs.length})`}
            </button>
          ))}
        </div>
        {error && <p className="error" role="alert">{error}</p>}
        {loading ? <p>Loading documents...</p> : shown.length === 0 ? (
          <div className="card empty">
            <h2>{docs.length ? "Nothing matches this filter" : "Your vault is empty"}</h2>
            <p>{docs.length ? "Clear the filter or choose another tag." : "Write your first document to get a summary and tags."}</p>
          </div>
        ) : (
          <div className="grid">
            {shown.map((doc) => (
              <article key={doc._id} className="card doc">
                <h2>{doc.title}</h2>
                <p>{doc.summary}</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {doc.tags?.map((t) => <span key={t} className="tag">#{t}</span>)}
                </div>
                <p className="muted byline">By {doc.createdBy?.name || "Unknown"}</p>
                <div className="flex flex-wrap gap-2 actions">
                  <button className="btn small outline" onClick={() => setVersionsFor(doc._id)}>History</button>
                  {(me.role === "admin" || doc.createdBy?._id === me._id) && (
                    <>
                      <button className="btn small outline" onClick={() => navigate(`/edit/${doc._id}`)}>Edit</button>
                      {["summary", "tags"].map((type) => (
                        <button key={type} className="btn small outline" disabled={Boolean(busy)} onClick={() => regenerate(doc._id, type)}>
                          {busy === doc._id + type ? "Working..." : `Refresh ${type}`}
                        </button>
                      ))}
                      <button className="btn small danger" onClick={() => remove(doc)}>Delete</button>
                    </>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
      <aside className="card feed">
        <h2>Recent activity</h2>
        {recent.length === 0 ? <p className="muted">No edits yet.</p> : (
          <ul>
            {recent.map((r) => (
              <li key={r.id}>
                <strong>{r.title}</strong>
                <p className="muted">{r.edit.editedBy?.name || "Unknown"}, {new Date(r.edit.editedAt).toLocaleDateString()}</p>
              </li>
            ))}
          </ul>
        )}
      </aside>
    </div>
  );
}
