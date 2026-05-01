import React from 'react';
import { Box, Typography } from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

import gr from '../components/assets/gr.png';
import gr2 from '../components/assets/gr2.png';
import gr3 from '../components/assets/gr3.png';
import gr4 from '../components/assets/gr4.png';

const Contacts = () => {
  return (
    <section className="py-10 px-4 max-w-[1200px] mx-auto">
      <Typography variant="h4" className="font-bold mb-8 text-[#333]">Контакты</Typography>
      
      <div className="flex justify-between gap-8 max-[650px]:flex-col">
        <div className="w-1/3 space-y-6 mt-20 max-[650px]:w-full">
          <Typography variant="h6" className="font-bold mb-4">Центральный офис и склад</Typography>
          
          <div className="flex gap-3"><PhoneIcon className="text-[#1976d2]" /><Typography>+7 (3952) 648-139</Typography></div>
          <div className="flex gap-3"><EmailIcon className="text-[#1976d2]" /><Typography>postav.irk@mail.ru</Typography></div>
          <div className="flex gap-3"><WhatsAppIcon className="text-[#1976d2]" /><Typography>+7(924) 626-33-40</Typography></div>
          <div className="flex gap-3"><LocationOnIcon className="text-[#1976d2]" /><Typography>г. Иркутск ул. Ракитная стр 4 корп 11</Typography></div>
          <div className="flex gap-3"><AccessTimeIcon className="text-[#1976d2]" /><Typography>Пн-Пт с 9:00 до 18:00, сб с 09:00 до 14:00</Typography></div>
        </div>

        <div className="w-2/3 max-[650px]:w-full">
          <img src={gr} alt="Map" className="w-full h-auto rounded-lg shadow-sm" />
        </div>
      </div>
      <div className="flex justify-between gap-8 max-[650px]:flex-col">
        <div className="w-1/3 space-y-6 mt-20 max-[650px]:w-full">
          <Typography variant="h6" className="font-bold mb-4">Центральный офис и склад</Typography>
          
          <div className="flex gap-3"><PhoneIcon className="text-[#1976d2]" /><Typography>+7 (3952) 648-139</Typography></div>
          <div className="flex gap-3"><EmailIcon className="text-[#1976d2]" /><Typography>postav.irk@mail.ru</Typography></div>
          <div className="flex gap-3"><WhatsAppIcon className="text-[#1976d2]" /><Typography>+7(924) 626-33-40</Typography></div>
          <div className="flex gap-3"><LocationOnIcon className="text-[#1976d2]" /><Typography>г. Иркутск ул. Ракитная стр 4 корп 11</Typography></div>
          <div className="flex gap-3"><AccessTimeIcon className="text-[#1976d2]" /><Typography>Пн-Пт с 9:00 до 18:00, сб с 09:00 до 14:00</Typography></div>
        </div>

        <div className="w-2/3 max-[650px]:w-full">
          <img src={gr2} alt="Map" className="w-full h-auto rounded-lg shadow-sm" />
        </div>
      </div>
      <div className="flex justify-between gap-8 max-[650px]:flex-col">
        <div className="w-1/3 space-y-6 mt-20 max-[650px]:w-full">
          <Typography variant="h6" className="font-bold mb-4">Центральный офис и склад</Typography>
          
          <div className="flex gap-3"><PhoneIcon className="text-[#1976d2]" /><Typography>+7 (3952) 648-139</Typography></div>
          <div className="flex gap-3"><EmailIcon className="text-[#1976d2]" /><Typography>postav.irk@mail.ru</Typography></div>
          <div className="flex gap-3"><WhatsAppIcon className="text-[#1976d2]" /><Typography>+7(924) 626-33-40</Typography></div>
          <div className="flex gap-3"><LocationOnIcon className="text-[#1976d2]" /><Typography>г. Иркутск ул. Ракитная стр 4 корп 11</Typography></div>
          <div className="flex gap-3"><AccessTimeIcon className="text-[#1976d2]" /><Typography>Пн-Пт с 9:00 до 18:00, сб с 09:00 до 14:00</Typography></div>
        </div>

        <div className="w-2/3 max-[650px]:w-full">
          <img src={gr3} alt="Map" className="w-full h-auto rounded-lg shadow-sm" />
        </div>
      </div>
      <div className="flex justify-between gap-8 max-[650px]:flex-col">
        <div className="w-1/3 space-y-6 mt-20 max-[650px]:w-full">
          <Typography variant="h6" className="font-bold mb-4">Центральный офис и склад</Typography>
          
          <div className="flex gap-3"><PhoneIcon className="text-[#1976d2]" /><Typography>+7 (3952) 648-139</Typography></div>
          <div className="flex gap-3"><EmailIcon className="text-[#1976d2]" /><Typography>postav.irk@mail.ru</Typography></div>
          <div className="flex gap-3"><WhatsAppIcon className="text-[#1976d2]" /><Typography>+7(924) 626-33-40</Typography></div>
          <div className="flex gap-3"><LocationOnIcon className="text-[#1976d2]" /><Typography>г. Иркутск ул. Ракитная стр 4 корп 11</Typography></div>
          <div className="flex gap-3"><AccessTimeIcon className="text-[#1976d2]" /><Typography>Пн-Пт с 9:00 до 18:00, сб с 09:00 до 14:00</Typography></div>
        </div>

        <div className="w-2/3 max-[650px]:w-full">
          <img src={gr4} alt="Map" className="w-full h-auto rounded-lg shadow-sm" />
        </div>
      </div>

            

    </section>
  );
};

export default Contacts;