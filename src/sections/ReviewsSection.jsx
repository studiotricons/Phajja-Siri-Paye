'use client';
import React from 'react';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';

const ReviewCard = ({ review, id }) => (
  <div key={id} className="flex-shrink-0 w-96 mx-4">
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 hover:border-amber-500/50 transition-all h-full shadow-sm dark:shadow-none">
      <FaQuoteLeft className="text-amber-500/30 text-4xl mb-4" />
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <FaStar
            key={i}
            className={`text-sm ${i < review.rating ? 'text-amber-500' : 'text-gray-300 dark:text-gray-700'}`}
          />
        ))}
      </div>
      <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-6">&ldquo;{review.text}&rdquo;</p>
      <div className="flex items-center gap-3">
        <img src={review.image} alt={review.name} className="w-12 h-12 rounded-full border-2 border-amber-500/30" />
        <div>
          <h4 className="text-gray-900 dark:text-white font-semibold text-sm">{review.name}</h4>
          <p className="text-gray-500 text-xs">{review.role}</p>
        </div>
      </div>
    </div>
  </div>
);

const ReviewsSection = () => {
  const reviews = [
    {
      id: 1,
      name: 'Ahmed Khan',
      role: 'Food Blogger',
      rating: 5,
      text: 'Best Siri Paye in Lahore! The taste is exactly like my nani used to make. Authentic, rich, and absolutely delicious.',
      image: 'https://randomuser.me/api/portraits/men/32.jpg',
    },
    {
      id: 2,
      name: 'Fatima Ali',
      role: 'Regular Customer',
      rating: 5,
      text: "I've been coming here for 15 years. The quality never drops. Phajja Uncle's hospitality keeps me coming back every weekend.",
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
    },
  ];

  const duplicatedReviews = [...reviews, ...reviews, ...reviews];

  return (
    <section id="reviews" className="w-full bg-gray-50 dark:bg-gray-950 py-20 overflow-hidden transition-colors">
      <div className="max-w-7xl mx-auto px-4 mb-12">
        <div className="text-center mb-16">
          <p className="text-amber-600 dark:text-amber-500 text-sm font-semibold tracking-widest uppercase mb-3">
            Testimonials
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">What People Say</h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto" />
        </div>
      </div>

      <div className="relative mb-8">
        <div className="flex animate-scroll-reviews hover:[animation-play-state:paused]">
          {duplicatedReviews.map((review, index) => (
            <ReviewCard key={`r1-${review.id}-${index}`} review={review} id={`r1-${review.id}-${index}`} />
          ))}
        </div>
      </div>

      <div className="relative">
        <div className="flex animate-scroll-reviews-reverse hover:[animation-play-state:paused]">
          {[...duplicatedReviews].reverse().map((review, index) => (
            <ReviewCard key={`r2-${review.id}-${index}`} review={review} id={`r2-${review.id}-${index}`} />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scroll-reviews {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        @keyframes scroll-reviews-reverse {
          0% { transform: translateX(-33.33%); }
          100% { transform: translateX(0); }
        }
        .animate-scroll-reviews {
          animation: scroll-reviews 35s linear infinite;
        }
        .animate-scroll-reviews-reverse {
          animation: scroll-reviews-reverse 35s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default ReviewsSection;
