import logo from "../assets/logo.png";

const Navbar = () => {
  return (
    <nav className="bg-blue-900 text-white px-6 py-4 flex justify-between items-center shadow-lg">
      {/* Logo */}
<div className="flex items-center space-x-1">
  <img 
    src={logo} 
    alt="Engineering College Logo" 
    className="h-14 w-auto filter invert brightness-0"
  />
  <span className="text-2xl font-bold">Engineering College</span>
</div>



      {/* Navigation Links */}
      <ul className="flex space-x-6 font-medium">
        <li><a href="#home" className="hover:text-blue-300">Home</a></li>
        <li><a href="#about" className="hover:text-blue-300">About</a></li>
        <li><a href="#programs" className="hover:text-blue-300">Programs</a></li>
        <li><a href="#admissions" className="hover:text-blue-300">Admissions</a></li>
        <li><a href="#contact" className="hover:text-blue-300">Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
