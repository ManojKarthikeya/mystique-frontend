"use client";
import { useProject } from "../ProjectContext";
import { useEffect, useState } from "react";

export default function EditDetailsPage() {
  const { data, setData } = useProject();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (data.uuid && !data.projectName) {
      setLoading(true);
      fetch("http://localhost:3000/generate-requirements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ uuid: data.uuid })
      })
        .then(res => res.json())
        .then(resp => setData((prev: any) => ({ ...prev, ...resp })))
        .catch(() => setError("Failed to fetch requirements"))
        .finally(() => setLoading(false));
    }
  }, [data.uuid, data.projectName, setData]);

  console.log(data)
  // Handlers for dynamic fields
  const handleChange = (field: string, value: any) => {
    setData((prev: any) => ({ ...prev, [field]: value }));
  };
  // For array fields (features, modules, technologies)
  const handleArrayChange = (field: string, idx: number, subfield: string, value: any) => {
    setData((prev: any) => ({
      ...prev,
      [field]: prev[field].map((item: any, i: number) => i === idx ? { ...item, [subfield]: value } : item)
    }));
  };
  const handleArrayAdd = (field: string, emptyObj: any) => {
    setData((prev: any) => ({ ...prev, [field]: [...prev[field], emptyObj] }));
  };
  const handleArrayRemove = (field: string, idx: number) => {
    setData((prev: any) => ({ ...prev, [field]: prev[field].filter((_: any, i: number) => i !== idx) }));
  };
  // For string array (technologies)
  const handleStringArrayChange = (field: string, idx: number, value: string) => {
    setData((prev: any) => ({
      ...prev,
      [field]: prev[field].map((item: string, i: number) => i === idx ? value : item)
    }));
  };
  const handleStringArrayAdd = (field: string) => {
    setData((prev: any) => ({ ...prev, [field]: [...prev[field], ""] }));
  };
  const handleStringArrayRemove = (field: string, idx: number) => {
    setData((prev: any) => ({ ...prev, [field]: prev[field].filter((_: string, i: number) => i !== idx) }));
  };

  if (loading) return <main className="flex min-h-screen items-center justify-center bg-[var(--background)] text-[var(--foreground)]">Loading...</main>;
  if (error) return <main className="flex min-h-screen items-center justify-center text-red-600 bg-[var(--background)]">{error}</main>;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-[var(--background)] text-[var(--foreground)]">
      <h1 className="text-3xl font-bold mb-8 text-primary tracking-tight">Edit Project Details</h1>
      <div className="mb-6 flex flex-col items-center">
        <span className="text-primary font-semibold text-lg">Repository UUID</span>
        <span className="font-mono bg-card text-secondary px-3 py-2 rounded mt-1 text-base shadow">{data.uuid || "-"}</span>
      </div>
      <form className="flex flex-col gap-6 w-full max-w-3xl">
        <div className="flex flex-col md:flex-row gap-4 items-center bg-card rounded-lg p-4 shadow">
          <label className="font-semibold text-primary w-48">Project Name</label>
          <input className="flex-1 border-none rounded px-3 py-2 bg-transparent text-secondary focus:outline-primary" value={data.projectName} onChange={e => handleChange("projectName", e.target.value)} />
        </div>
        <div className="flex flex-col md:flex-row gap-4 items-center bg-card rounded-lg p-4 shadow">
          <label className="font-semibold text-primary w-48">Description</label>
          <textarea className="flex-1 border-none rounded px-3 py-2 bg-transparent text-secondary focus:outline-primary min-h-[120px]" value={data.description} onChange={e => handleChange("description", e.target.value)} />
        </div>
        <div className="flex flex-col md:flex-row gap-4 items-center bg-card rounded-lg p-4 shadow">
          <label className="font-semibold text-primary w-48">Scope</label>
          <textarea className="flex-1 border-none rounded px-3 py-2 bg-transparent text-secondary focus:outline-primary min-h-[120px]" value={data.scope} onChange={e => handleChange("scope", e.target.value)} />
        </div>

        {/* Features */}
        <div className="bg-card rounded-lg p-4 shadow">
          <div className="font-semibold text-primary mb-2 text-lg">Feature Specification</div>
          <div className="flex flex-col gap-4">
            {data.features?.map((f: any, i: number) => (
              <div key={i} className="rounded text-card p-4 mb-2 shadow flex flex-col gap-2">
                <div className="flex flex-col md:flex-row gap-2 items-center">
                  <label className="text-primary w-40">Feature Name</label>
                  <input className="flex-1 border border-primary rounded px-2 py-1 bg-card text-secondary focus:outline-primary" placeholder="Feature Name" value={f.name} onChange={e => handleArrayChange("features", i, "name", e.target.value)} />
                </div>
                <div className="flex flex-col md:flex-row gap-2 items-center">
                  <label className="text-primary w-40">Description</label>
                  <textarea className="flex-1 border border-primary rounded px-2 py-1 bg-card text-secondary focus:outline-primary min-h-[120px]" placeholder="Feature Description" value={f.description} onChange={e => handleArrayChange("features", i, "description", e.target.value)} />
                </div>
                <div className="flex flex-col md:flex-row gap-2 items-start">
                  <div className="text-primary w-40">Functional Requirements</div>
                  <div className="flex-1 flex flex-col gap-1">
                    {f.functionalRequirements?.map((req: string, j: number) => (
                      <div key={j} className="flex gap-2 items-center">
                        <input className="flex-1 border border-primary rounded px-2 py-1 bg-card text-secondary focus:outline-primary" value={req} onChange={e => {
                          const updated = [...f.functionalRequirements];
                          updated[j] = e.target.value;
                          handleArrayChange("features", i, "functionalRequirements", updated);
                        }} />
                        <button type="button" className="text-red-500 font-bold hover:underline" onClick={() => {
                          const updated = f.functionalRequirements.filter((_: any, k: number) => k !== j);
                          handleArrayChange("features", i, "functionalRequirements", updated);
                        }}>Remove</button>
                      </div>
                    ))}
                    <button type="button" className="text-primary hover:underline mt-1" onClick={() => handleArrayChange("features", i, "functionalRequirements", [...(f.functionalRequirements||[]), ""])}>Add Requirement</button>
                  </div>
                </div>
                <div className="flex flex-col md:flex-row gap-2 items-start">
                  <div className="text-primary w-40">Non-Functional Requirements</div>
                  <div className="flex-1 flex flex-col gap-1">
                    {f.nonFunctionalRequirements?.map((req: string, j: number) => (
                      <div key={j} className="flex gap-2 items-center">
                        <input className="flex-1 border-none rounded px-2 py-1 bg-card text-secondary focus:outline-primary" value={req} onChange={e => {
                          const updated = [...f.nonFunctionalRequirements];
                          updated[j] = e.target.value;
                          handleArrayChange("features", i, "nonFunctionalRequirements", updated);
                        }} />
                        <button type="button" className="text-red-500 font-bold hover:underline" onClick={() => {
                          const updated = f.nonFunctionalRequirements.filter((_: any, k: number) => k !== j);
                          handleArrayChange("features", i, "nonFunctionalRequirements", updated);
                        }}>Remove</button>
                      </div>
                    ))}
                    <button type="button" className="text-primary hover:underline mt-1" onClick={() => handleArrayChange("features", i, "nonFunctionalRequirements", [...(f.nonFunctionalRequirements||[]), ""])}>Add Requirement</button>
                  </div>
                </div>
                <button type="button" className="text-red-600 font-bold hover:underline self-end" onClick={() => handleArrayRemove("features", i)}>Remove Feature</button>
              </div>
            ))}
            <button type="button" className="text-primary hover:underline self-start" onClick={() => handleArrayAdd("features", { name: "", description: "", functionalRequirements: [""], nonFunctionalRequirements: [""] })}>Add Feature</button>
          </div>
        </div>

        {/* Modules */}
        <div className="bg-card rounded-lg p-4 shadow">
          <div className="font-semibold text-primary mb-2 text-lg">Modules</div>
          <div className="flex flex-col gap-4">
            {data.modules?.map((m: any, i: number) => (
              <div key={i} className="rounded bg-secondary text-card p-4 mb-2 shadow flex flex-col gap-2">
                <div className="flex flex-col md:flex-row gap-2 items-center">
                  <label className="text-primary w-40">Module Name</label>
                  <input className="flex-1 border-none rounded px-2 py-1 bg-card text-secondary focus:outline-primary" placeholder="Module Name" value={m.name} onChange={e => handleArrayChange("modules", i, "name", e.target.value)} />
                </div>
                <div className="flex flex-col md:flex-row gap-2 items-center">
                  <label className="text-primary w-40">Purpose</label>
                  <textarea className="flex-1 border border-primary rounded px-2 py-1 bg-transparent text-secondary focus:outline-primary min-h-[120px]" placeholder="Module Purpose" value={m.purpose} onChange={e => handleArrayChange("modules", i, "purpose", e.target.value)} />
                </div>
                <button type="button" className="text-red-600 font-bold hover:underline self-end" onClick={() => handleArrayRemove("modules", i)}>Remove Module</button>
              </div>
            ))}
            <button type="button" className="text-primary hover:underline self-start" onClick={() => handleArrayAdd("modules", { name: "", purpose: "" })}>Add Module</button>
          </div>
        </div>

        {/* Technologies */}
        <div className="bg-card rounded-lg p-4 shadow">
          <div className="font-semibold text-primary mb-2 text-lg">Technologies</div>
          <div className="flex flex-col gap-2">
            {data.technologies?.map((t: string, i: number) => (
              <div key={i} className="flex gap-2 items-center">
                <input className="flex-1 border-none rounded px-2 py-1 bg-secondary text-card focus:outline-primary" value={t} onChange={e => handleStringArrayChange("technologies", i, e.target.value)} />
                <button type="button" className="text-red-600 font-bold hover:underline" onClick={() => handleStringArrayRemove("technologies", i)}>Remove</button>
              </div>
            ))}
            <button type="button" className="text-primary hover:underline self-start" onClick={() => handleStringArrayAdd("technologies")}>Add Technology</button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4 items-center bg-card rounded-lg p-4 shadow">
          <label className="font-semibold text-primary w-48">Compatibility Requirement</label>
          <input className="flex-1 border-none rounded px-3 py-2 bg-secondary text-card focus:outline-primary" value={data.compatibilityRequirement} onChange={e => handleChange("compatibilityRequirement", e.target.value)} />
        </div>

        <button type="submit" className="bg-primary text-secondary px-6 py-2 rounded-lg font-semibold text-lg shadow hover:scale-105 transition-transform self-end">Next</button>
      </form>
    </main>
  );
}
