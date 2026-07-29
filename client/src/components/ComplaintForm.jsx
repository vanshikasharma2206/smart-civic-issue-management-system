import { useState } from "react";

function ComplaintForm({ onSubmit, loading }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [lat, setLat] = useState("");
  const [lng, setLng] = useState("");
  const [image, setImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");

  const handleImageChange = (file) => {
    setImage(file);
    setPreviewUrl(file ? URL.createObjectURL(file) : "");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("location", location);
    if (lat) formData.append("lat", lat);
    if (lng) formData.append("lng", lng);
    if (image) formData.append("image", image);

    await onSubmit(formData);
    setTitle("");
    setDescription("");
    setLocation("");
    setLat("");
    setLng("");
    setImage(null);
    setPreviewUrl("");
  };

  return (
    <form className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm" onSubmit={handleSubmit}>
      <h2 className="text-lg font-semibold text-slate-800">Submit New Complaint</h2>

      <input className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
      <textarea className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="Description" rows={4} value={description} onChange={(e) => setDescription(e.target.value)} required />
      <input className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="Location / Address" value={location} onChange={(e) => setLocation(e.target.value)} required />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <input className="rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="Latitude (optional)" value={lat} onChange={(e) => setLat(e.target.value)} />
        <input className="rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="Longitude (optional)" value={lng} onChange={(e) => setLng(e.target.value)} />
      </div>

      <input className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" type="file" accept="image/*" onChange={(e) => handleImageChange(e.target.files?.[0])} />
      {previewUrl && <img src={previewUrl} alt="Preview" className="h-44 w-full rounded-lg object-cover" />}

      <button type="submit" disabled={loading} className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:opacity-60">
        {loading ? "Submitting..." : "Submit Complaint"}
      </button>
    </form>
  );
}

export default ComplaintForm;
