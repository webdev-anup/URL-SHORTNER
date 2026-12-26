import { useEffect, useState } from "react";
import { api, API_URL } from "../api";

export default function Admin() {
  const [urls, setUrls] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/api/admin/urls")
      .then((data) => setUrls(data.urls))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">All URLs (Admin)</h1>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <table className="w-full border bg-white text-left text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2">Short link</th>
            <th className="p-2">Original URL</th>
            <th className="p-2">Clicks</th>
            <th className="p-2">Created by</th>
          </tr>
        </thead>
        <tbody>
          {urls.map((u) => (
            <tr key={u._id} className="border-t">
              <td className="p-2">
                <a
                  href={`${API_URL}/${u.shortId}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  {u.shortId}
                </a>
              </td>
              <td className="max-w-xs truncate p-2">{u.redirectURL}</td>
              <td className="p-2">{u.visitHistory.length}</td>
              <td className="p-2">
                {u.createdBy
                  ? `${u.createdBy.name} (${u.createdBy.email})`
                  : "-"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
