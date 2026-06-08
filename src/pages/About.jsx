import Footer from "../components/common/footer";

export const About = () => {
  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-richblack-900 text-richblack-5 flex flex-col">
      <section className="py-20 px-8 text-center" style={{ background: "linear-gradient(135deg, #2d1b4e 0%, #1a1a2e 100%)" }}>
        <h1 className="text-5xl font-bold mb-6">About <span style={{ color: "#FF1F6A" }}>Edumitra</span></h1>
        <p className="text-richblack-300 text-lg max-w-2xl mx-auto">
          We're on a mission to democratize quality education through personalized AI-powered learning experiences.
        </p>
      </section>
      <section className="py-16 px-8 max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4" style={{ color: "#FF1F6A" }}>Our Vision</h2>
            <p className="text-richblack-300 leading-relaxed">
              Edumitra believes every student deserves a learning experience tailored to their unique needs, pace, and goals.
              By combining expert instruction with AI-driven personalization, we're making world-class education accessible to everyone.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[["🎓","Expert Instructors"],["🤖","AI-Powered"],["🌍","Global Community"],["📱","Learn Anywhere"]].map(([icon, label]) => (
              <div key={label} className="bg-richblack-800 rounded-xl p-4 text-center border border-richblack-700">
                <div className="text-3xl mb-2">{icon}</div>
                <p className="text-sm text-richblack-200">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};
