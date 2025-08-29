const CampusLife = () => {
  const facilities = [
    { 
      title: "Modern Labs", 
      img: "https://plus.unsplash.com/premium_photo-1742926583018-9c468fefda61?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      desc: "State-of-the-art laboratories equipped with the latest technology for practical learning." 
    },
    { 
      title: "Library", 
      img: "https://images.unsplash.com/photo-1623156167557-281309073eef?q=80&w=2232&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      desc: "A vast collection of books, journals, and digital resources to support research and studies." 
    },
    { 
      title: "Sports", 
      img: "https://plus.unsplash.com/premium_photo-1708696217059-c1a1dfc28d0f?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      desc: "Well-maintained playgrounds and indoor facilities encouraging fitness and team spirit." 
    },
    { 
      title: "Cultural Activities", 
      img: "https://images.unsplash.com/photo-1682830820060-d0b46f412606?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      desc: "A vibrant hub of cultural events, fests, and clubs that foster creativity and inclusiveness." 
    },
  ];

  return (
    <section id="about" className="px-8 py-16 bg-blue-50">
      <h2 className="text-3xl font-bold text-center text-blue-900 mb-10">Campus Life</h2>
      <div className="grid md:grid-cols-4 gap-8">
        {facilities.map((fac, i) => (
          <div key={i} className="bg-white rounded-xl shadow hover:shadow-lg overflow-hidden">
            <img src={fac.img} alt={fac.title} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-semibold text-lg text-blue-900">{fac.title}</h3>
              <p className="text-gray-600 text-sm mt-2">
                {fac.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CampusLife;
