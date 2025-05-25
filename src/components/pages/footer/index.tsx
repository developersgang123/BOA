import React from 'react';
import { useNavigate } from 'react-router-dom';

const Footer: React.FC = () => {
    const navigate = useNavigate()
    return (
        <footer className="bg-black text-white py-40 w-[100%] flex items-center justify-center">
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
                        <h4 className="font-bold mb-2">Company</h4>
                        <ul className='flex flex-col gap-[15px] text-[14px]'>
                            <li><a className="hover:text-gray-400" onClick={() => navigate('/')}>Home</a></li>
                            <li><a className="hover:text-gray-400" onClick={() => navigate('/company')}>About Us</a></li>
                            <li><a className="hover:text-gray-400" onClick={() => navigate('/career')}>Career</a></li>
                            <li><a className="hover:text-gray-400" onClick={() => navigate('/login')}>Client Portal</a></li>
                            <li><a className="hover:text-gray-400" onClick={() => navigate('/signup')}>Start Membership</a></li>
                            <li><a className="hover:text-gray-400" onClick={() => navigate('/contact')}>Contact Us</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-2">Services</h4>
                        <ul className='flex flex-col gap-[15px] text-[14px] '>
                            <li><a className="hover:text-gray-400" onClick={() => navigate('/realestate')}>Real Estate</a></li>
                            <li><a className="hover:text-gray-400" onClick={() => navigate('/retirement')}>Retirement</a></li>
                            <li><a className="hover:text-gray-400" onClick={() => navigate('/gold')}>Gold</a></li>
                            <li><a className="hover:text-gray-400" onClick={() => navigate('/crypto')}>Cryptocurrency</a></li>
                            <li><a className="hover:text-gray-400" onClick={() => navigate('/nfts')}>NFTs</a></li>
                            <li><a className="hover:text-gray-400" onClick={() => navigate('/stocks')}>Stocks & ETFs</a></li>
                            <li><a className="hover:text-gray-400" onClick={() => navigate('/forex')}>Foreign Exchange</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-2">Legal</h4>
                        <ul className='flex flex-col gap-[15px] text-[14px]'>
                            <li><a className="hover:text-gray-400" onClick={() => navigate('/privacy-policy')}>Privacy Policy</a></li>
                            <li><a className="hover:text-gray-400">Terms of Use</a></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-4 border-t border-gray-800 pt-4">
                    <p className="text-[10px] text-white font-light">
                        How QuantumTrade calculates return on Investment, all return figures shown above are actual and fixed, not for illustrative purposes only. Before investing, consider your investment objectives and QuantumTrade's charges and expenses. QuantumTrade's internet-based services are designed to assist clients in achieving discrete financial goals. They are intended to provide comprehensive tax advice and financial planning with respect to every aspect of a client's financial situation and can incorporate specific investments that clients hold elsewhere. QuantumTrade is available to everyone Globally
                    </p>
                    <p className="text-sm text-gray-500 mt-2">
                        Copyright © 2020 QuantumTrade. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
