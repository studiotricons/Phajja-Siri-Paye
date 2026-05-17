import React from 'react';

import { FaMapMarkerAlt, FaClock, FaStar, FaUtensils } from 'react-icons/fa';



const AboutSection = () => {

  const features = [

    {

      icon: <FaUtensils size={28} />,

      title: "Authentic Recipe",

      desc: "Secret family recipe passed down through generations"

    },

    {

      icon: <FaStar size={28} />,

      title: "Premium Quality",

      desc: "Only the finest ingredients selected daily"

    },

    {

      icon: <FaClock size={28} />,

      title: "Fresh Daily",

      desc: "Prepared fresh every morning at 4 AM"

    },

    {

      icon: <FaMapMarkerAlt size={28} />,

      title: "Original Location",

      desc: "Same spot since 1960s, Lahore's heritage"

    }

  ];



  return (

    <section id="about" className="w-full bg-gray-50 dark:bg-gray-950 py-20 px-4 transition-colors">

      <div className="max-w-6xl mx-auto">

        

        <div className="text-center mb-16">

          <p className="text-amber-600 dark:text-amber-500 text-sm font-semibold tracking-widest uppercase mb-3">

            Our Story

          </p>

          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">

            About Phajja Siri Paye

          </h2>

          <div className="w-24 h-1 bg-amber-500 mx-auto" />

        </div>



        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16 mb-20">

          

          <div className="flex-shrink-0 w-full lg:w-1/2">

            <div className="relative">

              <img

                src="https://ik.imagekit.io/cbvpkh3in/WhatsApp%20Image%202026-05-17%20at%208.30.25%20PM.jpeg?updatedAt=1779033781075"

                alt="Phajja Siri Paye Shop"

                className="w-full h-80 sm:h-96 object-cover rounded-2xl shadow-2xl"

              />

              <div className="absolute -bottom-6 -right-6 bg-amber-500 text-gray-900 px-6 py-4 rounded-xl shadow-xl">

                <p className="text-3xl font-bold">60+</p>

                <p className="text-sm font-semibold">Years of Legacy</p>

              </div>

            </div>

          </div>



          <div className="w-full lg:w-1/2">

            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-6">

              A Legacy of Authentic Taste

            </h3>

            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-6">

              Since the 1960s, Phajja Siri Paye has been serving the most authentic 

              Siri Paye in Lahore. Our secret family recipe, passed down through 

              three generations, brings you the true taste of tradition.

            </p>

            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-8">

              Every morning at 4 AM, our master chefs begin preparing the finest 

              selection of fresh ingredients. The slow-cooked perfection and 

              unique blend of spices create an unforgettable experience.

            </p>

            

            <div className="flex items-center gap-4">

              <div className="flex -space-x-3">

                {[1,2,3,4].map((i) => (

                  <div key={i} className="w-10 h-10 rounded-full bg-gray-300 dark:bg-gray-700 border-2 border-gray-50 dark:border-gray-950 flex items-center justify-center text-xs text-gray-800 dark:text-white font-bold">

                    {i}K+

                  </div>

                ))}

              </div>

              <p className="text-gray-600 dark:text-gray-400 text-sm">

                <span className="text-gray-900 dark:text-white font-semibold">10,000+</span> Happy Customers

              </p>

            </div>

          </div>

        </div>



        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {features.map((feature, index) => (

            <div 

              key={index}

              className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 hover:border-amber-500/50 transition-all duration-300 group"

            >

              <div className="w-14 h-14 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center text-amber-600 dark:text-amber-500 mb-4 group-hover:bg-amber-500 group-hover:text-gray-900 transition-all duration-300">

                {feature.icon}

              </div>

              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{feature.title}</h4>

              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{feature.desc}</p>

            </div>

          ))}

        </div>



      </div>

    </section>

  );

};



export default AboutSection;

