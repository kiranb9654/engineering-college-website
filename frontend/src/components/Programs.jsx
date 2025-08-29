const Programs = () => {
  const programs = [
    { name: "Computer Science", icon: "fa-solid fa-laptop-code" },
    { name: "Mechanical Engineering", icon: "fa-solid fa-cogs" },
    { name: "Civil Engineering", icon: "fa-solid fa-building" },
    { name: "Electrical Engineering", icon: "fa-solid fa-bolt" },
  ];

  return (
    <section id="programs" className="px-8 py-16 bg-white text-center">
      <h2 className="text-3xl font-bold text-blue-900 mb-10">Our Programs</h2>
      <div className="grid md:grid-cols-4 gap-8">
        {programs.map((prog, i) => (
          <div key={i} className="p-6 bg-blue-50 rounded-xl shadow hover:shadow-lg transition">
            <i className={`${prog.icon} text-blue-900 text-4xl mb-4`}></i>
            <h3 className="font-semibold text-lg">{prog.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Programs;
