import { useState, useEffect } from 'react';
import { HiMenuAlt2 } from "react-icons/hi";
import { IoMdArrowDropdown, IoMdArrowDropup } from "react-icons/io";
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showSideBar, setShowSideBar] = useState(false);
  const [isSidebarServiceOpen, setIsSidebarServiceOpen] = useState(false);
  const navigate = useNavigate()
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleDropdownHover = (isOpen: boolean) => {
    setIsDropdownOpen(isOpen);
  };

  const toggleSidebar = () => {
    setShowSideBar(!showSideBar);
  };

  const toggleSidebarService = () => {
    setIsSidebarServiceOpen(!isSidebarServiceOpen);
  };

  return (
    <div>
      <div
        className={`w-[100%] h-[10vh] flex justify-center items-center fixed top-0 z-50 transition-colors duration-300 ${isScrolled ? 'bg-[#0B1118] shadow-lg' : 'bg-transparent'
          }`}
      >
        <div className="w-[85%] h-full flex items-center justify-center max-[650px]:justify-between md:ml-10">
          <span className="w-[30%] h-[100%] flex items-center max-[650px]:w-[50%]">
            <img src="/quantum.png" alt="" className='w-[180px] max-[650px]:w-[300px]' />
          </span>
          <span className="w-[70%] flex gap-[70px] items-center text-[#F7F3EA] text-[14px] max-[650px]:hidden">
            <p className="cursor-pointer hover:text-[#CFA85A]" onClick={() => navigate('/')}>Home</p>
            <p className="cursor-pointer hover:text-[#CFA85A]" onClick={() => navigate('/company')}>Company</p>

            <div
              className="relative"
              onMouseEnter={() => handleDropdownHover(true)}
            >
              <p className="cursor-pointer hover:text-[#CFA85A]">Services</p>
              {isDropdownOpen && (
                <div className="absolute left-0 mt-2 w-[200px] bg-[#111A23] border border-[#263342] shadow-lg rounded-md">
                  <ul className="text-[#F7F3EA]" onMouseLeave={() => handleDropdownHover(false)}>
                    <li className="px-4 py-2 hover:bg-[#18212B] hover:text-[#CFA85A] cursor-pointer" onClick={() => navigate('/bitcoin')}>Bitcoin</li>
                    <li className="px-4 py-2 hover:bg-[#18212B] hover:text-[#CFA85A] cursor-pointer" onClick={() => navigate('/oil')}>Oil</li>
                    <li className="px-4 py-2 hover:bg-[#18212B] hover:text-[#CFA85A] cursor-pointer" onClick={() => navigate('/agriculture')}>Agriculture</li>
                  </ul>
                </div>
              )}
            </div>

            <p className="cursor-pointer hover:text-[#CFA85A]" onClick={() => navigate('/career')}>Career</p>
            <p className="cursor-pointer hover:text-[#CFA85A]" onClick={() => navigate('/contact')}>Contact</p>
            <button className="border h-[40px] w-[120px] border-[#CFA85A] text-[#CFA85A] hover:bg-[#CFA85A] hover:text-[#0B1118]" onClick={() => navigate('/login')}>
              Login
            </button>
          </span>
          <span className='hidden max-[650px]:flex'>
            <HiMenuAlt2 className='text-[30px] text-white cursor-pointer' onClick={toggleSidebar} />
          </span>
        </div>
      </div>

      <div className={`fixed top-0 left-0 h-full bg-[#111A23] w-[250px] z-50 transform transition-transform duration-300 ${showSideBar ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col text-[#F7F3EA] p-4">
          <p className="mb-4 cursor-pointer hover:text-[#CFA85A]" onClick={() => navigate('/')}>Home</p>
          <p className="mb-4 cursor-pointer hover:text-[#CFA85A]" onClick={() => navigate('/company')}>Company</p>

          <div className="mb-4 cursor-pointer hover:text-[#CFA85A]" onClick={toggleSidebarService}>
            <div className="flex justify-between items-center">
              <p>Services</p>
              {isSidebarServiceOpen ? <IoMdArrowDropup /> : <IoMdArrowDropdown />}
            </div>

            {isSidebarServiceOpen && (
              <div className="ml-4 mt-2 flex flex-col gap-[15px] text-[12px]">
                <p className="mb-2 cursor-pointer hover:text-[#CFA85A]" onClick={() => navigate('/bitcoin')}>Bitcoin</p>
                <p className="mb-2 cursor-pointer hover:text-[#CFA85A]" onClick={() => navigate('/oil')}>Oil</p>
                <p className="mb-2 cursor-pointer hover:text-[#CFA85A]" onClick={() => navigate('/agriculture')}>Agriculture</p>
              </div>
            )}
          </div>

          <p className="mb-4 cursor-pointer hover:text-[#CFA85A]" onClick={() => navigate('/career')}>Career</p>
          <p className="mb-4 cursor-pointer hover:text-[#CFA85A]" onClick={() => navigate('/contact')}>Contact</p>
          <button className="border h-[40px] w-[120px] border-[#CFA85A] text-[#CFA85A] hover:bg-[#CFA85A] hover:text-[#0B1118] mt-4" onClick={() => navigate('/login')}>
            Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;
