const Footer = () => {
  return (
    <footer id="contact" className="bg-blue-900 text-white px-8 py-10">
      <div className="grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-lg font-bold mb-2">EngiCollege</h3>
          <p>123 Engineering Street,<br />Tech City, India</p>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-2">Contact</h3>
          <p>Email: info@engicollege.edu</p>
          <p>Phone: +91 98765 43210</p>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-2">Follow Us</h3>
          <div className="flex space-x-4 text-xl">
            <i className="fab fa-facebook hover:text-blue-400"></i>
            <i className="fab fa-twitter hover:text-blue-400"></i>
            <i className="fab fa-linkedin hover:text-blue-400"></i>
            <i className="fab fa-instagram hover:text-blue-400"></i>
          </div>
        </div>
      </div>
      <p className="text-center mt-8 text-sm">
        © {new Date().getFullYear()} EngiCollege. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
