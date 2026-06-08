import { Link } from "react-router-dom";
import Footer from "../components/common/footer";

export const Home = () => {
  const features = [
    {
      icon: "🎯",
      title: "Personalized Learning Paths",
      desc: "Edumitra leverages AI and adaptive learning algorithms to create personalized learning paths for each student. The platform analyzes student performance, learning styles, and individual goals to provide tailored recommendations and customized content.",
    },
    {
      icon: "⚡",
      title: "Adaptive Content and Difficulty Levels",
      desc: "Edumitra adapts the difficulty of exercises and learning materials in real-time, based on student performance. This ensures students are constantly challenged but not overwhelmed, optimizing their learning journey.",
    },
    {
      icon: "📊",
      title: "Real-Time Feedback and Progress Tracking",
      desc: "Edumitra provides instant feedback on student work, highlighting areas for improvement and offering constructive suggestions. The platform also tracks student progress, enabling them to monitor their growth and stay motivated.",
    },
  ];

  const stats = [
    { value: "10K+", label: "Active Students" },
    { value: "500+", label: "Expert Instructors" },
    { value: "2000+", label: "Courses Available" },
    { value: "95%", label: "Satisfaction Rate" },
  ];

  return (
    <div className="text-richblack-5 flex flex-col min-h-[calc(100vh-3.5rem)]">
      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center text-center px-8 py-24 bg-richblack-900 overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ background: "radial-gradient(ellipse at center, #FF1F6A 0%, transparent 70%)" }} />
        <span className="relative text-sm font-semibold px-4 py-1 rounded-full mb-6" style={{ background: "rgba(255,31,106,0.15)", color: "#FF1F6A", border: "1px solid rgba(255,31,106,0.3)" }}>
          AI-Powered Personalized Learning
        </span>
        <h1 className="relative text-4xl md:text-6xl font-bold text-richblack-5 mb-6 max-w-3xl leading-tight">
          Edumitra's Unique Approach:{" "}
          <span style={{ color: "#FF1F6A" }}>A Personalized Learning Experience</span>
        </h1>
        <p className="relative text-richblack-300 text-lg max-w-2xl mb-8">
          Learn at your own pace with AI-driven personalization, adaptive content, and real-time feedback that shapes your unique educational journey.
        </p>
        <div className="relative flex gap-4 flex-wrap justify-center">
          <Link to="/signUp" className="px-8 py-3 rounded-lg font-semibold text-white transition-all" style={{ background: "#FF1F6A" }}>
            Get Started Free
          </Link>
          <Link to="/about" className="px-8 py-3 rounded-lg font-semibold border border-richblack-600 text-richblack-100 hover:border-richblack-400 transition-all">
            Learn More
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-richblack-800 py-12 px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-3xl font-bold" style={{ color: "#FF1F6A" }}>{s.value}</p>
              <p className="text-richblack-300 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-8 bg-richblack-900">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((f) => (
              <div key={f.title} className="bg-richblack-800 rounded-2xl p-8 border border-richblack-700 hover:border-pink-400 transition-colors">
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="font-bold text-lg mb-3" style={{ color: "#FF1F6A" }}>{f.title}</h3>
                <p className="text-richblack-300 leading-relaxed text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-8" style={{ background: "linear-gradient(135deg, #2d1b4e 0%, #1a1a2e 100%)" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-richblack-5 mb-4">Ready to Start Your Personalized Learning Journey?</h2>
          <p className="text-richblack-300 mb-8">Join thousands of students already learning smarter with Edumitra.</p>
          <Link to="/signUp" className="px-10 py-4 rounded-lg font-bold text-white text-lg inline-block transition-all hover:opacity-90" style={{ background: "#FF1F6A" }}>
            Join Edumitra Today
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};
