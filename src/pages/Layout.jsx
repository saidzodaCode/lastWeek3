import React from 'react';
import { Outlet, Link } from 'react-router-dom'; 
import icon from '../components/assets/icon.png';

import gr5 from '../components/assets/gr5.png';

import { 
  Phone, 
  MapPin, 
  Clock, 
  Warehouse, 
  Layers, 
  Send, 
  MessageCircle, 
  Camera 
} from 'lucide-react';

export default function Layout() {
  return (
    <>
      <header className="w-full font-sans">
      <div className="bg-white px-10 py-4 flex items-center justify-between border-b border-gray-100">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2">
            <img src={gr5} alt="Поставщик" className="h-8" /> 
            <span className="text-xl font-black uppercase tracking-tight text-[#272727]">Поставщик</span>
          </Link>
          <div className="h-8 w-[1px] bg-gray-300 mx-2"></div>
          <p className="text-gray-500 text-sm max-w-[150px] leading-tight">
            От завода без посредников
          </p>
        </div>

        <nav className="flex items-center gap-10 text-sm font-semibold text-[#1A82FF]">
          <Link to="/about" className="hover:opacity-80 transition-opacity">Доставка</Link>
          <Link to="/blog" className="hover:opacity-80 transition-opacity">Оплата</Link>
          <Link to="/contact" className="hover:opacity-80 transition-opacity">Политика</Link>
          <Link to="/cont" className="hover:opacity-80 transition-opacity">Контакты</Link>
        </nav>

        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-[#1A82FF]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6.62 10.79a15.1 15.1 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
            </svg>
            <span className="text-xl font-bold text-[#272727]">8-800-550-01-09</span>
          </div>
          
          <div className="relative cursor-pointer">
            <svg className="w-8 h-8 text-[#1A82FF]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span className="absolute -top-2 -right-2 bg-[#FF4D4D] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white">
              30
            </span>
          </div>
        </div>
      </div>

      <div className="bg-[#EDEDED] px-10 py-3 flex items-center gap-6">
        <button className="bg-[#1A82FF] text-white px-6 py-3 flex items-center gap-3 font-bold uppercase text-sm rounded shadow-sm hover:bg-[#0066FF] transition-colors">
          <div className="grid grid-cols-2 gap-0.5">
            <div className="w-1.5 h-1.5 bg-white"></div>
            <div className="w-1.5 h-1.5 bg-white"></div>
            <div className="w-1.5 h-1.5 bg-white"></div>
            <div className="w-1.5 h-1.5 bg-white"></div>
          </div>
          Каталог
        </button>

        <div className="flex-grow flex">
          <input 
            type="text" 
            placeholder="Поиск" 
            className="w-full px-4 py-3 outline-none border-y border-l border-gray-300 rounded-l focus:border-[#1A82FF] transition-colors"
          />
          <button className="bg-[#1A82FF] px-5 flex items-center justify-center rounded-r hover:bg-[#0066FF] transition-colors">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>

        <div className="flex items-center gap-2 text-[#1A82FF] cursor-pointer hover:opacity-80 font-medium">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
          </svg>
          <span className="text-[#272727]">Иркутск</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </header>

      <main>
        <Outlet />
      </main>

      <footer className="bg-[#1f2229] text-[#9ca3af] py-14 font-sans">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-start gap-12">
        
        <div className="flex-1 space-y-8 min-w-[250px]">
          <div className="flex items-center gap-2 text-white">
            <Layers size={28} className="text-[#2563eb]" />
            <span className="text-xl font-bold tracking-tight uppercase">ПОСТАВЩИК</span>
          </div>
          
          <div className="space-y-3">
            <div className="text-[22px] font-medium text-white tracking-wide">8-800-550-01-09</div>
            <div className="text-sm opacity-80">postav.irk@mail.ru</div>
          </div>

          <div className="flex gap-3">
            <div className="p-1.5 text-[#2563eb] cursor-pointer hover:text-white transition-colors">
              <Send size={24} fill="currentColor" className="text-[#2563eb]" />
            </div>
            <div className="p-1.5 text-[#2563eb] cursor-pointer hover:text-white transition-colors">
              <MessageCircle size={24} fill="currentColor" />
            </div>
            <div className="p-1.5 text-[#2563eb] cursor-pointer hover:text-white transition-colors flex items-center font-bold text-xl">
              VK
            </div>
            <div className="p-1.5 text-[#2563eb] cursor-pointer hover:text-white transition-colors">
              <Camera size={24} />
            </div>
          </div>

          <div className="text-[12px] opacity-40 pt-4">
            © 2023 все права защищены
          </div>
        </div>

        <div className="hidden md:block w-[1px] h-64 bg-gray-700 self-center opacity-30"></div>

        <div className="flex-1 space-y-6">
          <h3 className="text-white font-semibold text-sm">Информация</h3>
          <ul className="space-y-5 text-[13px]">
            <li><a href="#" className="hover:text-white transition-colors">Оплата</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Доставка</a></li>
            <li><a href="#" className="hover:text-white transition-colors leading-relaxed">Политика обработки персональных данных</a></li>
            <li><a href="#" className="hover:text-white transition-colors leading-relaxed">Согласие на обработку персональных данных</a></li>
          </ul>
        </div>

        <div className="flex-1 space-y-6">
          <h3 className="text-white font-semibold text-sm">Центральный офис и склад</h3>
          <ul className="space-y-6 text-[13px]">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-[#2563eb] mt-0.5" />
              <span>г. Иркутск ул. Ракитная стр 4 корп 11</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-[#2563eb]" />
              <span>8-800-550-01-09</span>
            </li>
            <li className="flex items-start gap-3">
              <Clock size={18} className="text-[#2563eb] mt-0.5" />
              <div className="leading-relaxed">
                Режим работы: Пн-Пт с 9:00 до 18:00,<br />
                Сб с 9:00 до 14:00
              </div>
            </li>
            <li className="flex items-center gap-3 text-white cursor-pointer group">
              <Warehouse size={18} className="text-[#2563eb]" />
              <span className="group-hover:underline">Региональные склады</span>
            </li>
          </ul>
        </div>

      </div>
    </footer>
    </>
  );
}