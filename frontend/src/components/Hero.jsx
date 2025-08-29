const Hero = () => {
  return (
    <section id="home" className="bg-blue-100 flex flex-col md:flex-row items-center justify-between px-8 py-16">
      <div className="max-w-xl">
        <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
          Welcome to EngiCollege
        </h2>
        <p className="text-gray-700 mb-6">
          Shaping the engineers of tomorrow with excellence in education, innovation, and research.
        </p>
        <a href="#admissions" className="bg-blue-900 text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-blue-700 transition">
          Apply Now
        </a>
      </div>
      <img 
        src="https://images.unsplash.com/photo-1576495199011-eb94736d05d6?q=80&w=2072&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
        alt="Campus" 
        className="w-full md:w-1/2 rounded-lg shadow-lg mt-8 md:mt-0"
      />
    </section>
  );
};

export default Hero;
