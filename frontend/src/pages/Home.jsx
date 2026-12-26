import { useEffect, useState } from "react";
import { api, API_URL } from "../api";

export default function Home() {
  const [url, setUrl] = useState("");
  const [urls, setUrls] = useState([]);
  const [newId, setNewId] = useState("");
  const [error, setError] = useState("");

  const loadUrls = () =>
    api("/api/urls")
      .then((data) => setUrls(data.urls))
      .catch((err) => setError(err.message));

  useEffect(() => {
    loadUrls();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const data = await api("/url", { method: "POST", body: { url } });
      setNewId(data.id);
      setUrl("");
      loadUrls();
    } catch (err) {
      setError(err.message);
    }
  };

  const shortLink = (id) => `${API_URL}/${id}`;

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Shorten a URL</h1>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          required
          placeholder="www.example.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="flex-1 rounded border bg-white p-2"
        />
        <button className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
          Generate
        </button>
      </form>

      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

      {newId && (
        <div className="mt-4 flex items-center justify-between rounded border border-green-300 bg-green-50 p-3 text-sm">
          <a
            href={shortLink(newId)}
            target="_blank"
            rel="noreferrer"
            className="text-green-800 underline"
          >
            {shortLink(newId)}
          </a>
          <button
            onClick={() => navigator.clipboard.writeText(shortLink(newId))}
            className="rounded bg-green-700 px-2 py-1 text-white hover:bg-green-800"
          >
            Copy
          </button>
        </div>
      )}

      <h2 className="mb-2 mt-8 text-xl font-semibold">Your URLs</h2>

      {urls.length === 0 ? (
        <p className="text-gray-500">No URLs yet.</p>
      ) : (
        <table className="w-full border bg-white text-left text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2">Short link</th>
              <th className="p-2">Original URL</th>
              <th className="p-2">Clicks</th>
            </tr>
          </thead>
          <tbody>
            {urls.map((u) => (
              <tr key={u._id} className="border-t">
                <td className="p-2">
                  <a
                    href={shortLink(u.shortId)}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    {u.shortId}
                  </a>
                </td>
                <td className="max-w-xs truncate p-2">{u.redirectURL}</td>
                <td className="p-2">{u.visitHistory.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
