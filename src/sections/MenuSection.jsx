import React from 'react';

import { FaStar } from 'react-icons/fa';



const MenuCard = ({ item }) => (

  <div className="flex-shrink-0 w-72 sm:w-80 mx-3 group">

    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden hover:border-amber-500/50 transition-all duration-300 shadow-sm dark:shadow-none">

      <div className="relative h-48 overflow-hidden">

        <img

          src={item.image}

          alt={item.name}

          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"

        />

        <span className="absolute top-3 left-3 bg-amber-500 text-gray-900 text-xs font-bold px-3 py-1 rounded-full">

          {item.tag}

        </span>

        <div className="absolute top-3 right-3 flex items-center bg-black/60 px-2 py-1 rounded-full">

          <FaStar className="text-amber-500 text-xs mr-1" />

          <span className="text-white text-xs font-semibold">{item.rating}</span>

        </div>

      </div>



      <div className="p-5">

        <div className="flex justify-between items-start mb-2">

          <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-500 transition-colors">

            {item.name}

          </h3>

          <span className="text-amber-600 dark:text-amber-500 font-bold text-lg">{item.price}</span>

        </div>

        <p className="text-gray-600 dark:text-gray-400 text-sm">{item.desc}</p>

        <button

          type="button"

          className="mt-4 w-full py-2.5 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white text-sm font-semibold rounded-lg hover:bg-amber-500 hover:text-gray-900 transition-all"

        >

          Order Now

        </button>

      </div>

    </div>

  </div>

);



const MenuSection = () => {

  const menuItems = [

    {

      id: 1,

      name: "Siri Paye Special",

      price: "Rs. 450",

      desc: "Traditional slow-cooked trotters in rich spicy gravy",

      image: "https://ik.imagekit.io/cbvpkh3in/WhatsApp%20Image%202026-05-17%20at%208.29.32%20PM.jpeg?updatedAt=1779033780758",

      rating: 4.9,

      tag: "Bestseller"

    },

    {

      id: 2,

      name: "Maghaz Fry",

      price: "Rs. 380",

      desc: "Crispy fried brain masala with special spices",

      image: "https://kimi-web-img.moonshot.cn/img/i.dawn.com/a024351290da77f950a2a8b8902c1012cb78b8f2.jpg",

      rating: 4.8,

      tag: "Popular"

    },

    {

      id: 3,

      name: "Nihari Special",

      price: "Rs. 500",

      desc: "Slow-cooked beef stew with bone marrow",

      image: "https://kimi-web-img.moonshot.cn/img/images.immediate.co.uk/39396629fd7676db1db6f8c1a004fc2c0ee0f314.jpg",

      rating: 4.9,

      tag: "Chef's Pick"

    },

    {

      id: 4,

      name: "Halwa Puri",

      price: "Rs. 200",

      desc: "Classic breakfast with sweet semolina & fried bread",

      image: "https://kimi-web-img.moonshot.cn/img/sb-cafetalk.s3.amazonaws.com/e3c5efa4abf29bddbb7c63da6e154b67e0429fc9.jpg",

      rating: 4.7,

      tag: "Breakfast"

    },

    {

      id: 5,

      name: "Paya Soup",

      price: "Rs. 350",

      desc: "Rich bone broth with traditional herbs",

      image: "https://kimi-web-img.moonshot.cn/img/pakistanatlas.com/85c84ba9110fb2448fa83bcaec953a6c852c839f.png",

      rating: 4.6,

      tag: "Healthy"

    },

    {

      id: 6,

      name: "Beef Nihari",

      price: "Rs. 480",

      desc: "Tender beef in thick spicy gravy with garnishes",

      image: "https://kimi-web-img.moonshot.cn/img/i.tribune.com.pk/f3490c1f62cd6581f8db73baf48b82119d8c2ca9.png",

      rating: 4.8,

      tag: "Spicy"

    }

  ];



  const duplicatedItems = [...menuItems, ...menuItems, ...menuItems];



  return (

    <section id="menu" className="w-full bg-gray-50 dark:bg-gray-950 py-20 overflow-hidden transition-colors">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">

        <div className="text-center mb-16">

          <p className="text-amber-600 dark:text-amber-500 text-sm font-semibold tracking-widest uppercase mb-3">

            Our Menu

          </p>

          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">

            Signature Dishes

          </h2>

          <div className="w-24 h-1 bg-amber-500 mx-auto" />

        </div>

      </div>



      <div className="relative">

        <div className="flex animate-scroll hover:[animation-play-state:paused]">

          {duplicatedItems.map((item, index) => (

            <MenuCard key={`${item.id}-${index}`} item={item} />

          ))}

        </div>

      </div>



      <div className="relative mt-8">

        <div className="flex animate-scroll-reverse hover:[animation-play-state:paused]">

          {[...duplicatedItems].reverse().map((item, index) => (

            <MenuCard key={`reverse-${item.id}-${index}`} item={item} />

          ))}

        </div>

      </div>



      <style>{`

        @keyframes scroll {

          0% { transform: translateX(0); }

          100% { transform: translateX(-33.33%); }

        }

        @keyframes scroll-reverse {

          0% { transform: translateX(-33.33%); }

          100% { transform: translateX(0); }

        }

        .animate-scroll {

          animation: scroll 25s linear infinite;

        }

        .animate-scroll-reverse {

          animation: scroll-reverse 30s linear infinite;

        }

      `}</style>

    </section>

  );

};



export default MenuSection;

