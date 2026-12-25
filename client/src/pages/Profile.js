import { useEffect, useState } from "react";
import { getMyDocs } from "../utils/api";

export default function Profile() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [docs, setDocs] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getMyDocs()
      .then((res) => setDocs(res.data || []))
      .catch(() => setError("Could not load your documents."));
  }, []);

  return (
    <>
      <h1>{user.name}</h1>
      <p className="muted">{user.email}</p>
      <h2>Your documents</h2>
      {error && <p className="error">{error}</p>}
      {!error && docs.length === 0 && <p>You have not written any documents yet.</p>}
      <div className="grid">
        {docs.map((d) => (
          <article className="card" key={d._id}>
            <h3>{d.title}</h3>
            <p>{d.summary}</p>
          </article>
        ))}
      </div>
    </>
  );
}
