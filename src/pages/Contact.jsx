import { useState } from "react";
import Footer from "../components/common/footer";

export const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-richblack-900 text-richblack-5 flex flex-col">
      <section className="flex-1 py-16 px-8">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Contact <span style={{ color: "#FF1F6A" }}>Us</span></h1>
          <p className="text-richblack-300 mb-8">We'd love to hear from you. Send us a message and we'll get back to you soon.</p>
          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5 bg-richblack-800 rounded-2xl p-8 border border-richblack-700">
              <div>
                <label className="text-richblack-200 text-sm block mb-1">Name</label>
                <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" required
                  className="w-full bg-richblack-700 border border-richblack-600 rounded-lg px-4 py-3 text-richblack-5 focus:outline-none focus:border-yellow-50" />
              </div>
              <div>
                <label className="text-richblack-200 text-sm block mb-1">Email</label>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Your email" required
                  className="w-full bg-richblack-700 border border-richblack-600 rounded-lg px-4 py-3 text-richblack-5 focus:outline-none focus:border-yellow-50" />
              </div>
              <div>
                <label className="text-richblack-200 text-sm block mb-1">Message</label>
                <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Your message" required rows={5}
                  className="w-full bg-richblack-700 border border-richblack-600 rounded-lg px-4 py-3 text-richblack-5 focus:outline-none focus:border-yellow-50 resize-none" />
              </div>
              <button type="submit" className="py-3 rounded-lg font-bold text-white" style={{ background: "#FF1F6A" }}>Send Message</button>
            </form>
          ) : (
            <div className="text-center bg-richblack-800 rounded-2xl p-12 border border-richblack-700">
              <div className="text-6xl mb-4">✅</div>
              <h2 className="text-2xl font-bold mb-2">Message Sent!</h2>
              <p className="text-richblack-300">We'll get back to you within 24 hours.</p>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
};
