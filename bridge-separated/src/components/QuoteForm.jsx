import { useState } from "react";

export default function QuoteForm() {
  const [form, setForm] = useState({ name:"", phone:"", service:"", message:"" });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = e => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.service) {
      alert("Fill all fields");
      return;
    }
    const number = "254723914683";
    const text = encodeURIComponent(`Name:${form.name}\nPhone:${form.phone}\nService:${form.service}`);
    window.location.href = `https://wa.me/${number}?text=${text}`;
  };

  return (
    <form onSubmit={submit} className="p-10 space-y-4">
      <input name="name" value={form.name} onChange={handleChange} placeholder="Name"/>
      <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone"/>
      <select name="service" value={form.service} onChange={handleChange}>
        <option value="">Select</option>
        <option>Relocation</option>
        <option>Cleaning</option>
        <option>Marine Cargo</option>
      </select>
      <button>Send</button>
    </form>
  );
}
