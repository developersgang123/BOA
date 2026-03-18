import React from 'react';
import { useNavigate } from 'react-router-dom';

const Footer: React.FC = () => {
    const navigate = useNavigate()
    return (
        <footer className="bg-[#0B1118] text-white py-32 w-[100%] flex items-center justify-center border-t border-[#1D2733]">
            <div className='w-[90%]'>
                <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <img src="/quantum.png" alt="" className='w-[180px] max-[650px]:w-[300px]' />
                        <p>
                            Comprehensive financial advice and investment services that are tailored
                            to meet your individual needs.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold mb-2 text-[#F7F3EA]">Company</h4>
                        <ul className='flex flex-col gap-[15px] text-[14px] text-[#9DB0C3]'>
                            <li><a className="hover:text-[#CFA85A]" onClick={() => navigate('/')}>Home</a></li>
                            <li><a className="hover:text-[#CFA85A]" onClick={() => navigate('/company')}>About Us</a></li>
                            <li><a className="hover:text-[#CFA85A]" onClick={() => navigate('/career')}>Career</a></li>
                            <li><a className="hover:text-[#CFA85A]" onClick={() => navigate('/login')}>Client Portal</a></li>
                            <li><a className="hover:text-[#CFA85A]" onClick={() => navigate('/signup')}>Start Membership</a></li>
                            <li><a className="hover:text-[#CFA85A]" onClick={() => navigate('/contact')}>Contact Us</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-2 text-[#F7F3EA]">Services</h4>
                        <ul className='flex flex-col gap-[15px] text-[14px] text-[#9DB0C3]'>
                            <li><a className="hover:text-[#CFA85A]" onClick={() => navigate('/bitcoin')}>Bitcoin</a></li>
                            <li><a className="hover:text-[#CFA85A]" onClick={() => navigate('/oil')}>Oil</a></li>
                            <li><a className="hover:text-[#CFA85A]" onClick={() => navigate('/agriculture')}>Agriculture</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-2 text-[#F7F3EA]">Legal</h4>
                        <ul className='flex flex-col gap-[15px] text-[14px] text-[#9DB0C3]'>
                            <li><a className="hover:text-[#CFA85A]" onClick={() => navigate('/privacy-policy')}>Privacy Policy</a></li>
                            <li><a className="hover:text-[#CFA85A]">Terms of Use</a></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-4 border-t border-[#1D2733] pt-4">
                    <p className="text-[10px] text-[#9DB0C3] font-light">
                        How QuantumTrade calculates return on Investment, all return figures shown above are actual and fixed, not for illustrative purposes only. Before investing, consider your investment objectives and QuantumTrade's charges and expenses. QuantumTrade's internet-based services are designed to assist clients in achieving discrete financial goals. They are intended to provide comprehensive tax advice and financial planning with respect to every aspect of a client's financial situation and can incorporate specific investments that clients hold elsewhere. QuantumTrade is available to everyone Globally
                    </p>
                    <p className="text-sm text-[#7F8B99] mt-2">
                        Copyright © 2020 QuantumTrade. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
