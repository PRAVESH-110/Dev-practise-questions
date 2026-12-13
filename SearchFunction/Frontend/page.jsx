import { useEffect, useState } from "react";

function SearchInput() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState([]);

  useEffect(() => {
    const searchTerm = input.trim();

    if (!searchTerm) {
      setData([]);
      setError("");
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const getData = async () => {
      setLoading(true);
      setError("");

      try {
        const params = new URLSearchParams({ searchTerm });

        const result = await fetch(
          `/api/products?${params.toString()}`,
          { signal: controller.signal }
        );

        if (!result.ok) {
          throw new Error("Failed to fetch products");
        }

        const response = await result.json();
        setData(response.data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong");
          setData([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    getData();

    return () => {
      controller.abort();
    };
  }, [input]);

  return (
    <div>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Search products..."
      />

      {loading && <p>Searching products...</p>}

      {error && <p role="alert">{error}</p>}

      {!loading && !error && input.trim() && data.length === 0 && (
        <p>No products found.</p>
      )}

      {!loading && !error && data.length > 0 && (
        <ul>
          {data.map((product) => (
            <li key={product._id}>
              {product.name} — ₹{product.price}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SearchInput;