import React from 'react'

const Sidebanner = () => {
  // Reliable network images for Programming & E-Learning
  const bannerImages = [
    {
      id: 1,
      title: "Master 3D Coding",
      url: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=500', // React/Code Illustration
    },
    {
      id: 2,
      title: "Full Stack Roadmap",
      url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=500', // Laptop/Code
    },
    {
      id: 3,
      title: "E-Learning Platform",
      url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=500', // Digital Learning
    }
  ];

  return (
    <aside className="hidden lg:flex flex-col gap-6 p-5 w-[340px] h-screen sticky top-0 bg-white border-l border-gray-200 overflow-y-auto shadow-sm">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-bold text-gray-800">Learning Path</h2>
        <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full font-semibold">2026</span>
      </div>
      
      {bannerImages.map((image) => (
        <div 
          key={image.id} 
          className="relative group cursor-pointer overflow-hidden rounded-2xl bg-gray-100 aspect-video shadow-sm transition-all hover:shadow-xl"
        >
          {/* Image */}
          <img 
            src={image.url} 
            alt={image.title} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          
          {/* Overlay Text */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-4">
            <h3 className="text-white font-medium text-md">{image.title}</h3>
            <p className="text-gray-300 text-xs mt-1">Click to view details →</p>
          </div>
        </div>
      ))}

      {/* Static Info Card */}
      <div className="mt-4 p-5 bg-gradient-to-br from-indigo-600 to-blue-500 rounded-2xl text-white shadow-lg">
        <h4 className="font-bold">Join Our Community</h4>
        <p className="text-sm opacity-90 mt-2">Get access to exclusive programming roadmaps and 3D assets.</p>
        <button className="mt-4 w-full py-2 bg-white text-blue-600 rounded-xl font-bold text-sm hover:bg-gray-100 transition-colors">
          Start Learning
        </button>
      </div>
    </aside>
  )
}

export default Sidebanner