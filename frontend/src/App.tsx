import { FormEvent, useState } from "react";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

const SIZE_OPTIONS = ["1024x1024", "1536x1024", "1024x1536", "auto"];

function App() {
  const [prompt, setPrompt] = useState("A futuristic city skyline at sunset, digital art");
  const [size, setSize] = useState<string>(SIZE_OPTIONS[0]);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!prompt.trim()) {
      setError("Please enter a prompt to generate an image.");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE}/api/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, size }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "Failed to generate image.");
      }

      const data: { image?: string } = await response.json();

      if (!data.image) {
        throw new Error("No image returned from the server.");
      }

      setImageSrc(data.image);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unexpected error occurred.";
      setError(message);
      setImageSrc(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-shell">
      <header>
        <div>
          <p className="eyebrow">OpenAI Images • gpt-image-1</p>
          <h1>Prompt to Picture</h1>
          <p className="subtitle">Generate visuals from any idea with a single request.</p>
        </div>
        <span className="api-target">Backend: {API_BASE}/api/generate</span>
      </header>

      <main className="card">
        <form className="prompt-form" onSubmit={handleSubmit}>
          <label htmlFor="prompt">Prompt</label>
          <textarea
            id="prompt"
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            placeholder="Describe the image you want to see"
            rows={4}
            required
          />

          <div className="controls">
            <div className="select-group">
              <label htmlFor="size">Size</label>
              <select id="size" value={size} onChange={(event) => setSize(event.target.value)}>
                {SIZE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" disabled={isLoading}>
              {isLoading ? "Generating..." : "Generate image"}
            </button>
          </div>
        </form>

        {error && <div className="alert">{error}</div>}

        <section className="preview">
          {isLoading && <div className="loader" aria-live="polite">Creating your image…</div>}

          {!isLoading && imageSrc && (
            <figure>
              <img src={imageSrc} alt={prompt} />
              <figcaption>{prompt}</figcaption>
            </figure>
          )}

          {!isLoading && !imageSrc && !error && (
            <div className="placeholder">
              <p>Images you generate will appear here.</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
