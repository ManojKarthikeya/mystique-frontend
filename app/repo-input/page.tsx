"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useProject } from "../ProjectContext";

export default function RepoInputPage() {
  const [repoUrl, setRepoUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const { setData } = useProject();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("http://localhost:3000/process-repo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ repoUrl }),
      });
      const data = await res.json();
      if (data.uuid) {
        setData((prev: any) => ({ ...prev, repoUrl, uuid: data.uuid }));
        router.push("/edit-details");
      } else {
        setError("Invalid response from server");
      }
    } catch (err) {
      setError("Failed to process repository");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <h1 className="text-2xl font-bold mb-4">Enter GitHub Repository Link</h1>
      <form
        className="flex flex-col gap-4 w-full max-w-md"
        onSubmit={handleSubmit}
      >
        <input
          type="url"
          name="repoUrl"
          placeholder="https://github.com/user/repo"
          className="border rounded px-3 py-2"
          required
          value={repoUrl}
          onChange={(e) => setRepoUrl(e.target.value)}
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
          disabled={loading}
        >
          {loading ? "Processing..." : "Next"}
        </button>
        {error && <div className="text-red-600">{error}</div>}
      </form>
    </main>
  );
}
