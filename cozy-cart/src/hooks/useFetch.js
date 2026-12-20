import { useState, useEffect } from "react";

// CUSTOM HOOK: loads data from a URL and tells us if it is loading or failed
export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0); // changing this runs the effect again (retry)

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("Server error");
        return res.json();
      })
      .then((json) => {
        if (!cancelled) {
          setData(json);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError("Could not load products. Please check your internet connection.");
          setLoading(false);
        }
      });

    return () => {
      cancelled = true; // cleanup: ignore the result if the component is gone
    };
  }, [url, attempt]);

  return { data, loading, error, retry: () => setAttempt((a) => a + 1) };
}
