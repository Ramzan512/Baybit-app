/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight, ShieldCheck, LineChart, HeadphonesIcon, Gift, ShoppingCart, User } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen w-full font-sans bg-white flex flex-col items-center justify-center overflow-x-hidden p-0">
      
      {/* 1. ONE CENTERED WEBSITE CONTAINER */}
      <div 
        className="w-full relative flex flex-col px-4 sm:px-6 lg:px-8"
        style={{ maxWidth: '1200px', margin: '0 auto' }}
      >
        
        {/* HEADER */}
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 0' }} className="relative z-20">
          <a href="https://www.bybit.com" target="_blank" rel="noopener noreferrer" className="font-heading font-bold text-2xl sm:text-3xl tracking-tight text-gray-900 hover:text-primary transition-colors cursor-pointer block">
            BYBIT
          </a>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }} className="text-gray-900">
            <a href="https://www.bybit.com/user/assets/home" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors flex items-center justify-center bg-white/50 backdrop-blur-sm p-1.5 rounded-full cursor-pointer">
              <User className="w-6 h-6" />
            </a>
            <a href="https://www.bybit.com/en-US/rewards-hub" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors relative flex items-center justify-center bg-white/50 backdrop-blur-sm p-1.5 rounded-full cursor-pointer">
              <ShoppingCart className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 w-[18px] h-[18px] bg-orange-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full border-[1.5px] border-white border-solid">2</span>
            </a>
          </div>
        </header>

        {/* HERO SECTION */}
        <main 
          className="relative w-full py-8"
          style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: '550px' }}
        >
          {/* LARGE CRYPTO BACKGROUND PANEL */}
          {/* Starts behind the text section on the left and fills all the way to the right edge */}
          <div 
            className="absolute right-0 top-0 bottom-0 z-0"
            style={{
              width: '85%',
              backgroundImage: 'url("https://i.postimg.cc/BQxdyXSW/file-00000000e770720cba5eaee88b3acbe9.png")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          ></div>

          {/* Left Side: 50% Text */}
          <div className="w-1/2 flex flex-col items-start text-left relative z-10 pr-4">
            <h1 className="text-[2.75rem] sm:text-5xl lg:text-6xl xl:text-[5rem] font-heading font-bold tracking-tight text-gray-900 mb-6 leading-[1.05]">
              Trade Crypto. <br />
              <span className="text-primary block mt-2">Grow Your Wealth.</span>
            </h1>
            <p className="mt-2 text-lg sm:text-xl text-gray-500 font-medium leading-relaxed max-w-lg mb-10 bg-white/60 backdrop-blur-sm rounded-lg pr-4 py-1">
              Trade 1,000+ cryptocurrencies on a trusted and secure platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
              <a href="https://www.bybit.com/register" target="_blank" rel="noopener noreferrer" className="bg-primary hover:bg-orange-600 text-white font-semibold text-lg px-8 py-4 rounded-full transition-all flex items-center justify-center gap-2 w-full sm:w-auto text-center border-2 border-primary shadow-sm hover:shadow-md cursor-pointer">
                Get Started
                <ArrowRight className="w-5 h-5" />
              </a>
              <a href="https://www.bybit.com/markets" target="_blank" rel="noopener noreferrer" className="bg-white text-gray-900 border-2 border-gray-200 hover:border-gray-900 font-semibold text-lg px-8 py-4 rounded-full transition-all flex items-center justify-center w-full sm:w-auto text-center shadow-sm hover:shadow-md cursor-pointer">
                Explore Markets
              </a>
            </div>
          </div>

          {/* Right Side: 50% Layout Placeholder to keep text at 50% */}
          {/* Leaves exactly 50% of the area open so the hero background is fully visible here without any text blocking it */}
          <div className="w-1/2 relative z-10" style={{ alignSelf: 'stretch' }}></div>
        </main>

        {/* FEATURE SECTION */}
        {/* "Features section directly below hero section" */}
        <section className="w-full border-t border-gray-200/50 pt-10 pb-8 mt-4 relative z-10 bg-white/40 backdrop-blur-md rounded-2xl">
          <div className="grid grid-cols-4 gap-8 w-full">
            <a href="https://www.bybit.com/en-US/security" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center text-center group cursor-pointer">
              <ShieldCheck className="w-8 h-8 text-gray-900 mb-4 group-hover:text-primary transition-colors" strokeWidth={1.5} />
              <h3 className="text-base font-heading font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">Secure</h3>
              <p className="text-sm text-gray-500 leading-relaxed">Industry-leading data <br className="hidden lg:block"/> protection</p>
            </a>
            <a href="https://www.bybit.com/en-US/trade/usdt" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center text-center group cursor-pointer">
              <LineChart className="w-8 h-8 text-gray-900 mb-4 group-hover:text-primary transition-colors" strokeWidth={1.5} />
              <h3 className="text-base font-heading font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">Advanced Tools</h3>
              <p className="text-sm text-gray-500 leading-relaxed">Professional indicators <br className="hidden lg:block"/> and charts</p>
            </a>
            <a href="https://www.bybit.com/en-US/help-center" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center text-center group cursor-pointer">
              <HeadphonesIcon className="w-8 h-8 text-gray-900 mb-4 group-hover:text-primary transition-colors" strokeWidth={1.5} />
              <h3 className="text-base font-heading font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">24/7 Support</h3>
              <p className="text-sm text-gray-500 leading-relaxed">Always here to <br className="hidden lg:block"/> help you globally</p>
            </a>
            <a href="https://www.bybit.com/en-US/rewards-hub" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center text-center group cursor-pointer">
              <Gift className="w-8 h-8 text-gray-900 mb-4 group-hover:text-primary transition-colors" strokeWidth={1.5} />
              <h3 className="text-base font-heading font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">Rewards</h3>
              <p className="text-sm text-gray-500 leading-relaxed">Earn bonuses and <br className="hidden lg:block"/> exclusive perks</p>
            </a>
          </div>
        </section>

      </div>
    </div>
  );
}

