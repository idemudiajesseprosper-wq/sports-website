import React from "react";

const YoutubeCard = ({ videoId, category, title, description }) => {
  return (
    <div className="max-w-sm rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition bg-white">
      {/* Embedded YouTube video */}
      <div className="relative w-full h-40">
        <iframe
          className="absolute top-0 left-0 w-full h-full rounded-t-2xl"
          src={`https://www.youtube.com/embed/${videoId}`}
          title={title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>

      {/* Text section */}
      <div className="p-4">
        <p className="text-xs font-semibold text-gray-500 uppercase mb-1">
          {category}
        </p>
        <h2 className="text-md font-bold text-gray-800 mb-2">
          {title}
        </h2>
        <p className="text-sm text-gray-600">
          {description}
        </p>
      </div>
    </div>
  );
};

export default YoutubeCard;

