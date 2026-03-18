import React from 'react';
import Header from './header';
import Footer from './footer';
import NeedHelp from './needhelp';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <div className='flex flex-col min-h-screen bg-[#0B1118] text-white font-sans'>
            <Header />
            <main className='flex-grow'>{children}</main>
            <NeedHelp />
            <Footer />
            <style>
                {`
          @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600&family=Playfair+Display:wght@600;700&display=swap');

          .font-serif {
            font-family: 'Playfair Display', serif;
          }

          .font-sans {
            font-family: 'Space Grotesk', sans-serif;
          }
        `}
            </style>
        </div>
    );
};

export default Layout;
