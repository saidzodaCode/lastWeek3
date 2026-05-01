import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import productImg from "../components/assets/s1.png";

const products = [
  {
    title: "Пеноплэкс 20мм",
    price: "2 491",
    desc: "Высокая прочность и отличная теплоизоляция.",
  },
  {
    title: "Пеноплэкс 30мм",
    price: "3 200",
    desc: "Подходит для фасадов и перекрытий.",
  },
  {
    title: "Пеноплэкс 50мм",
    price: "1 345",
    desc: "Надёжное утепление стен и полов.",
  },
  {
    title: "Технониколь",
    price: "1 850",
    desc: "Современный утеплитель для любых задач.",
  },
  {
    title: "Изовер",
    price: "2 200",
    desc: "Минеральная теплоизоляция высокого класса.",
  },
];

export default function MainContent() {
  const [selectedProduct, setSelectedProduct] = useState({
    title: "Утеплитель ТеплоKnauf Стена 50 мм",
    price: "1 232",
    image: productImg,
    desc: "Минеральный утеплитель для стен. Безопасный, не колется, легко монтируется.",
  });

  return (
    <main className="bg-[#f7f8fa] min-h-screen py-14 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto">
        <section className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mb-14">
          <div className="grid lg:grid-cols-2 gap-10 p-10">
            <div className="bg-[#f4f7fb] rounded-3xl flex items-center justify-center p-10 min-h-[420px]">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.title}
                className="w-full max-w-[420px] object-contain hover:scale-105 duration-300"
              />
            </div>

            <div className="flex flex-col justify-center">
              <span className="text-[#1A82FF] font-semibold mb-4 uppercase text-sm tracking-wider">
                Каталог / Теплоизоляция
              </span>

              <h1 className="text-4xl font-bold text-[#272727] leading-tight mb-6">
                {selectedProduct.title}
              </h1>

              <div className="text-5xl font-black text-[#1A82FF] mb-6">
                {selectedProduct.price} ₽
              </div>

              <p className="text-gray-500 text-lg leading-8 mb-8 max-w-[600px]">
                {selectedProduct.desc}
              </p>

              <div className="flex gap-4">
                <button className="bg-[#1A82FF] hover:bg-[#0066ff] duration-300 text-white px-10 py-4 rounded-xl font-semibold shadow-lg">
                  В корзину
                </button>

                <button className="border border-gray-300 hover:border-[#1A82FF] hover:text-[#1A82FF] duration-300 px-10 py-4 rounded-xl font-semibold text-[#272727]">
                  Подробнее
                </button>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div>
            <h1 className="text-4xl font-bold">Описание</h1>
            <h1 className="mt-4 text-[#707070]">Минеральный утеплитель ТеплоKNAUF Стена Extra разработан специально для теплоизоляции наружных каркасных стен.Изготовлен из натуральных природных компонентов, в его составе не содержится фенол-формальдегидных и акриловых смол, это безопасный материал. Он не колется и не вызывает зуда при монтаже, мало пылит и мягкий на ощупь, без неприятных запахов. В том числе поэтому утеплитель ТеплоKNAUF Стена Extra рекомендуется применять для детских комнат или спален.</h1>
          <h1 className="font-bold mt-4">Особенности:</h1>

          <h1 className="mt-4 text-[#707070]">Простота и удобство в работе: материал легко режется, отлично монтируется враспор между стойками каркаса.
Материал благодаря своей упругости и прочности держится в конструкции, не спадая и не оседая
Формат – плита, толщина материала – 50 мм. Размер плиты удобен для монтажа силами одного человека
Долговечность: срок службы не менее 50 лет.
Компактно упакован: материал сжат в упаковке для более экономичной транспортировки и хранения. Подобная пачка содержит на 11% больше изоляции, чем обычная упаковка несжатой изоляции.
Защищен от влаги за счет гидрофобизирующей технологии Aquastatik
Не горит и не выделяет резкого удушливого дыма
Произведен в России.</h1>

<h1 className="font-bold mt-4">Способ установки при утеплении наружных каркасных стен: </h1>
<h1 className="mt-4 text-[#707070] mb-10">Для фиксации утеплителя рекомендуется монтировать каркас с шагом между стойками – 590 мм в свету.
Утеплитель устанавливается в каркас с поджатием по ширине 10-15 мм. Если каркас металлический, профиль также нужно заполнять утеплителем. Каждый последующий слой утеплителя монтируется с перекрытием стыков. Теплоизоляция должна плотно прилегать к элементам конструкции и монтироваться враспор. Не должно быть щелей и зазоров.
Установка снаружи здания ветро-гидрозащитной мембраны. Она раскатывается по каркасу и фиксируется с помощью шурупов по стойкам металлического каркаса или строительным степлером – к деревянному. Мембрана устанавливается снизу вверх, каждый последующий слой – выше предыдущего, внахлест - 10-15 см. Стыки рекомендуется проклеивать строительной лентой.
Установка прижимного бруса для создания вентиляционного зазора.
Монтаж внешней отделки фасада согласно рекомендациям производителя.
Установка внутри здания пароизоляционной пленки. Она раскатывается по каркасу и фиксируется с помощью шурупов по стойкам металлического каркаса или строительным степлером – к деревянному. Пленка устанавливается снизу вверх, каждый последующий слой – выше предыдущего, внахлест - 10-15 см. Стыки, места крепления и поврежденные области обязательно проклеивать строительной лентой.</h1>
          </div>
        </section>

        <div className="flex items-center justify-between mb-7">
          <h2 className="text-3xl font-bold text-[#272727]">
            Похожие товары
          </h2>
        </div>

        <Swiper
          modules={[Navigation]}
          navigation
          spaceBetween={25}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            640: {
              slidesPerView: 2,
            },
            1000: {
              slidesPerView: 3,
            },
            1300: {
              slidesPerView: 4,
            },
          }}
        >
          {products.map((item, i) => (
            <SwiperSlide key={i}>
              <ProductCard
                {...item}
                onClick={() =>
                  setSelectedProduct({
                    title: item.title,
                    price: item.price,
                    image: productImg,
                    desc: item.desc,
                  })
                }
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </main>
  );
}

function ProductCard({ title, price, desc, onClick }) {
  return (
    <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-xl duration-300 group cursor-pointer">
      <div className="bg-[#f7f8fa] h-[240px] flex items-center justify-center p-8">
        <img
          src={productImg}
          alt={title}
          className="max-h-full object-contain group-hover:scale-105 duration-300"
        />
      </div>

      <div className="p-6">
        <h3 className="text-lg font-bold text-[#272727] mb-3 line-clamp-2">
          {title}
        </h3>

        <p className="text-gray-500 text-sm leading-6 h-[50px] mb-5">
          {desc}
        </p>

        <div className="text-3xl font-black text-[#1A82FF] mb-5">
          {price} ₽
        </div>

        <button
          onClick={onClick}
          className="w-full bg-[#1A82FF] hover:bg-[#0066ff] duration-300 text-white py-3 rounded-xl font-semibold"
        >
          Выбрать
        </button>
      </div>
    </div>
  );
}