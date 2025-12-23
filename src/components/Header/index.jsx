import "./index.css";
import { FiSearch, FiHeart, FiShoppingBag, FiArrowLeft } from "react-icons/fi";
import { CiUser } from "react-icons/ci";
import { FaReact } from "react-icons/fa";


const Header = () => {
  return (
    <header className="header">
      <div className="header-top">
 <FaReact size={36} />

  
        {/* CENTER LOGO */}
        <h1 className="logo-text">LOGO</h1>

        {/* RIGHT ICONS */}
        <div className="icons">
          <FiSearch size={18} />
          <FiHeart size={18} />
          <FiShoppingBag size={18} />
          <CiUser size={18} />
          <span className="lang">ENG</span>
          <FiArrowLeft size={16} />
        </div>

      </div>

      <nav className="nav">
        <a>SHOP</a>
        <a>SKILLS</a>
        <a>STORIES</a>
        <a>ABOUT</a>
        <a>CONTACT US</a>
      </nav>
    </header>
  );
};

export default Header;
