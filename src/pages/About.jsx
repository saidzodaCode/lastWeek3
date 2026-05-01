import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';

import s1 from '../components/assets/s1.png';
import so from '../components/assets/so.png';
import s from '../components/assets/s.png';

const MainContent = () => {
  const swiperProps = {
    modules: [Navigation],
    navigation: true,
    loop: true,
    speed: 600,
    spaceBetween: 30,
    slidesPerView: 4,
    slidesPerGroup: 1,
    className: 'product-slider-custom',
    breakpoints: {
      0: { slidesPerView: 1 },
      640: { slidesPerView: 2 },
      1024: { slidesPerView: 3 },
      1280: { slidesPerView: 4 },
    },
  };

  return (
    <main className="bg-white min-h-screen py-16 px-4 md:px-10 lg:px-20 font-sans">
      <div className="max-w-[1400px] mx-auto">

        <section className="relative w-full h-[500px] bg-[#1a1a1a] overflow-hidden rounded-sm mb-20">
          <div
            className="absolute inset-0 z-0 bg-cover bg-center opacity-40"
            style={{
              backgroundImage:
                "url('https://your-background-warehouse-image.jpg')",
            }}
          />

          <div className="relative z-10 max-w-[1400px] mx-auto h-full px-10 flex items-center justify-between">
            <div className="max-w-xl">
              <h2 className="text-white text-5xl font-bold mb-6 tracking-tight">
                Новинка в России
              </h2>

              <p className="text-gray-300 text-2xl mb-10 leading-relaxed max-w-md">
                Север — теплоизоляция для сурового климата
              </p>

              <div className="flex items-baseline gap-3 mb-10 text-white">
                <span className="text-2xl font-light opacity-80">от</span>
                <span className="text-6xl font-black tracking-tighter">
                  850 ₽
                </span>
                <span className="text-2xl font-light opacity-80 uppercase tracking-widest ml-2">
                  за 3м²
                </span>
              </div>

              <button className="bg-[#1A82FF] text-white px-12 py-4 text-sm font-bold uppercase tracking-[2px] hover:bg-[#0066FF] transition-all">
                Подробнее
              </button>
            </div>

            <div className="hidden lg:block relative mr-10 translate-y-4">
              <div className="absolute inset-0 bg-[#1A82FF] blur-[120px] opacity-20 rounded-full" />
              <img
                src={so}
                alt="Север"
                className="relative z-10 w-[550px] object-contain"
              />
            </div>
          </div>
        </section>

        <ProductSection
          title="Теплоизоляция"
          swiperProps={swiperProps}
          products={[
            ['Пеноплэкс Комфорт 20мм', '2 491'],
            ['Пеноплэкс Комфорт 30мм', '3 200'],
            ['Пеноплэкс Комфорт 50мм', '1 345'],
            ['Пеноплэкс Комфорт 20 плит', '2 600'],
            ['Технониколь', '1 850'],
            ['Изовер', '2 200'],
          ]}
        />

        <ProductSection
          title="Строительные блоки"
          swiperProps={swiperProps}
          products={[
            ['Газобетонный блок D500', '6 500'],
            ['Кирпич облицовочный', '25'],
            ['Керамзитобетонный блок', '85'],
            ['Пеноблок стандарт', '120'],
            ['Шлакоблок', '95'],
            ['Силикатный кирпич', '30'],
          ]}
        />

        <ProductSection
          title="Листовые материалы"
          swiperProps={swiperProps}
          products={[
            ['Гипсокартон Кнауф 12.5мм', '450'],
            ['Фанера ФК 1525x1525', '850'],
            ['ОСП-3 (OSB) 9мм', '620'],
            ['ЦСП плита 10мм', '1 200'],
            ['ДСП ламинированная', '950'],
            ['МДФ панель', '730'],
          ]}
        />

        <ProductSection
          title="Кровля и водосток"
          swiperProps={swiperProps}
          products={[
            ['Металлочерепица Монтеррей', '580'],
            ['Гибкая черепица Shinglas', '420'],
            ['Водосточный желоб 3м', '950'],
            ['Профнастил С8', '490'],
            ['Конёк кровельный', '380'],
            ['Труба водосточная', '670'],
          ]}
        />

      </div>
    </main>
  );
};

const ProductSection = ({ title, products, swiperProps }) => (
  <section className="mb-16">
    <div className="flex justify-between items-end mb-8">
      <h2 className="text-4xl font-bold text-[#272727] tracking-tight">
        {title}
      </h2>

      <button className="bg-[#1A82FF] text-white px-10 py-3 text-xs font-bold uppercase tracking-widest hover:bg-[#0066FF] transition-all">
        Смотреть все
      </button>
    </div>

    <Swiper {...swiperProps}>
      {products.map(([name, price], i) => (
        <SwiperSlide key={i}>
          <ProductCard title={name} price={price} image={s} />
        </SwiperSlide>
      ))}
    </Swiper>
  </section>
);

const ProductCard = ({ title, price, image }) => (
  <div className="bg-white border border-gray-200 p-5 flex flex-col gap-4 hover:shadow-md transition-shadow h-full rounded-sm">
    <div className="relative h-48 w-full overflow-hidden flex items-center justify-center">
      <img
        src={image}
        alt={title}
        className="max-w-full max-h-full object-contain"
      />

      <span className="absolute top-0 left-0 bg-[#FF4D4D] text-white text-[10px] font-bold px-2 py-1 uppercase tracking-tighter">
        Это хит
      </span>
    </div>

    <div className="flex flex-col flex-grow">
      <div className="flex gap-1 mb-2">
        <div className="h-1 flex-grow bg-[#1A82FF]" />
        <div className="h-1 flex-grow bg-gray-200" />
        <div className="h-1 flex-grow bg-gray-200" />
        <div className="h-1 flex-grow bg-gray-200" />
        <div className="h-1 flex-grow bg-gray-200" />
      </div>

      <h3 className="text-[14px] font-medium leading-snug text-[#272727] min-h-[60px] mb-4">
        {title}
      </h3>

      <div className="text-2xl font-bold text-[#1A82FF] mt-auto">
        {price} ₽/шт.
      </div>
    </div>

    <div className="flex items-center gap-2 mt-2">
      <div className="flex items-center border border-gray-300 rounded overflow-hidden bg-white">
        <button className="px-3 py-2 text-gray-500 hover:bg-gray-100 border-r border-gray-300">
          -
        </button>

        <input
          type="text"
          defaultValue="1"
          className="w-10 text-center text-sm font-semibold outline-none"
        />

        <button className="px-3 py-2 text-gray-500 hover:bg-gray-100 border-l border-gray-300">
          +
        </button>
      </div>

      <button className="bg-[#1A82FF] p-3 rounded hover:bg-[#0066FF] transition-colors flex-grow flex justify-center text-white">
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      </button>
    </div>
  </div>
);

export default MainContent;