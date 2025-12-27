"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [config, setConfig] = useState(null);

  useEffect(() => {
    fetch("/api/config")
      .then(res => res.json())
      .then(data => setConfig(data));
  }, []);

  if (!config) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Next.js + Edge Config</h1>

      {config.enableNewFeature && (
        <p>✨ New Feature Enabled</p>
      )}

      {config.enableChat ? (
        <p>💬 Chat Enabled</p>
      ) : (
        <p>🚫 Chat Coming Soon</p>
      )}
    </div>
  );
}
