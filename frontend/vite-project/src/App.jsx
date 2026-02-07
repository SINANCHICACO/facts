import { useEffect, useState } from "react";
import "./index.css";

function App() {
  const [facts, setFacts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/facts/")
      .then(res => res.json())
      .then(data => {
        setFacts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filteredFacts = facts.filter(f =>
    f.fact.toLowerCase().includes(search.toLowerCase()) ||
    String(f.id).includes(search)
  );

  return (
    <div className="app">
      <header className="header">
        <h2 className="title">Facts from Django</h2>
        <input
          className="search-box"
          placeholder="Search by fact or ID..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </header>

      <main className="content">
        {loading ? (
          <div className="facts-grid loading-grid">
            {Array.from({ length: 4 }).map((_, i) => (
              <div className="skeleton" key={i} />
            ))}
          </div>
        ) : filteredFacts.length === 0 ? (
          <p className="loading-text">No facts found...</p>
        ) : (
          <div className="facts-grid">
            {filteredFacts.map(f => (
              <div className="fact-card" key={f.id}>
                <p className="fact-text">
                  <b>ID {f.id}:</b> {f.fact}
                </p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;