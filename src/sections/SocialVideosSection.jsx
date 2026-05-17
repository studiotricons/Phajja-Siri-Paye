'use client';
import React, { useState } from 'react';
import { FaPlay, FaTiktok, FaInstagram, FaYoutube, FaFacebook, FaTimes } from 'react-icons/fa';

const SocialVideosSection = () => {
  const [activeVideo, setActiveVideo] = useState(null);

  const videos = [
    {
      id: 1,
      platform: "tiktok",
      title: "Siri Paye Making Process",
      thumbnail: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=600&fit=crop",
      duration: "0:45",
      views: "1.2M",
      icon: <FaTiktok size={20} />
    },
    {
      id: 1,
      platform: "tiktok",
      title: "Siri Paye Making Process",
      thumbnail: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=600&fit=crop",
      duration: "0:45",
      views: "1.2M",
      icon: <FaTiktok size={20} />
    },
    {
      id: 1,
      platform: "tiktok",
      title: "Siri Paye Making Process",
      thumbnail: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=600&fit=crop",
      duration: "0:45",
      views: "1.2M",
      icon: <FaTiktok size={20} />
    },
    // ... more videos
  ];

  return (
    <section id="videos" className="w-full bg-gray-50 dark:bg-gray-950 py-20 transition-colors">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-amber-600 dark:text-amber-500 text-sm font-semibold tracking-widest uppercase mb-3">Social Media</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">Watch Our Story</h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto mb-6" />
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-4 mb-12">
          <a href="#" className="flex items-center gap-2 px-5 py-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-full text-gray-600 dark:text-gray-400 hover:bg-black hover:text-white transition-all">
            <FaTiktok size={24} />
            <span className="text-sm font-medium">TikTok</span>
          </a>
          <a href="#" className="flex items-center gap-2 px-5 py-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-full text-gray-600 dark:text-gray-400 hover:bg-pink-600 hover:text-white transition-all">
            <FaInstagram size={24} />
            <span className="text-sm font-medium">Instagram</span>
          </a>
          <a href="#" className="flex items-center gap-2 px-5 py-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-full text-gray-600 dark:text-gray-400 hover:bg-red-600 hover:text-white transition-all">
            <FaYoutube size={24} />
            <span className="text-sm font-medium">YouTube</span>
          </a>
          <a href="#" className="flex items-center gap-2 px-5 py-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-full text-gray-600 dark:text-gray-400 hover:bg-blue-600 hover:text-white transition-all">
            <FaFacebook size={24} />
            <span className="text-sm font-medium">Facebook</span>
          </a>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <div 
              key={video.id}
              className="group relative bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden hover:border-amber-500/50 transition-all cursor-pointer shadow-sm dark:shadow-none"
              onClick={() => setActiveVideo(video)}
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-all" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 group-hover:bg-amber-500 transition-all">
                    <FaPlay className="text-white text-xl ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs font-semibold px-2 py-1 rounded">{video.duration}</div>
                <div className="absolute top-3 left-3 bg-black text-white px-3 py-1.5 rounded-full flex items-center gap-2">
                  {video.icon}
                  <span className="text-xs font-semibold capitalize">{video.platform}</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-gray-900 dark:text-white font-semibold text-sm mb-1 group-hover:text-amber-600 dark:group-hover:text-amber-500 transition-colors">{video.title}</h3>
                <p className="text-gray-500 text-xs">{video.views} views</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SocialVideosSection;