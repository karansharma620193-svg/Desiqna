import { Link } from "react-router-dom";
import { FaLinkedin } from "react-icons/fa";

const Testimonials = () => {
  return (
    <div className="max-h-screen bg-gradient-to-r to-red-50 from-yellow-100 flex flex-col items-center justify-center py-5">
      <div className="w-full max-w-6xl mx-auto px-5 py-16 md:py-24 text-gray-800">
        
        <div className="text-center max-w-xl  mx-auto mt-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-5 mt-24 text-black font-sans">
            What Students <br /> Are Saying
          </h1>
        </div>

        {/* Slider Container */}
        <div className="relative overflow-hidden w-full mt-10">
          <div className="flex gap-6 animate-scroll">
            {[...testimonialData, ...testimonialData, ...testimonialData].map((t, index) => (
              <SliderCard key={index} {...t} />
            ))}
          </div>
        </div>
        
        <style jsx>{`
          @keyframes scroll {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-33.333%);
            }
          }
          
          .animate-scroll {
            animation: scroll 40s linear infinite;
            width: max-content;
          }
          
          .animate-scroll:hover {
            animation-play-state: paused;
          }
        `}</style>

        <div className="text-center mt-10">
          <Link
            to="https://docs.google.com/document/d/1nFt_jEgy1X-UaKU2bu3OnC365ADCL-ls_cpXUMJrvx0/edit"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-orange-500 hover:bg-red-700 text-white font-bold py-3 px-6 rounded inline-block"
          >
            View More
          </Link>
        </div>
      </div>
    </div>
  );
};

const SliderCard = ({ name, content, profile, image, isImage }) => {
  // If it's an image testimonial, render the image
  if (isImage) {
    return (
      <div className="flex-shrink-0 w-80 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-200 overflow-hidden h-auto">
        <img 
          src={image} 
          alt={`Testimonial from ${name}`}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  // Otherwise, render the text testimonial
  return (
    <div className="flex-shrink-0 w-80 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-200 p-6 text-gray-800 h-64 flex flex-col">
      <div className="flex justify-center items-center mb-4">
        <h6 className="font-bold text-sm uppercase text-black">{name}</h6>
        {profile !== "#" && (
          <a href={profile} target="_blank" rel="noopener noreferrer">
            <FaLinkedin className="text-blue-600 ml-3 hover:text-blue-700 text-xl" />
          </a>
        )}
      </div>

      <p className="text-sm text-center leading-relaxed flex-grow overflow-y-auto">
        <span className="text-3xl font-bold text-orange-500 mr-1">"</span>
        {content}
        <span className="text-3xl font-bold text-orange-500 ml-1">"</span>
      </p>
    </div>
  );
};

const testimonialData = [
  
  
  {
    name: "Dec Student",
    profile: "#",
    isImage: true,
    image: "./testimonials/2.jpeg" // Replace with actual image URL
  },
  
  {
    name: "Dec Student",
    profile: "#",
    isImage: true,
    image: "./testimonials/3.jpeg" // Replace with actual image URL
  },
  {
    name: "Dp Student",
    profile: "#",
    isImage: true,
    image: "./testimonials/4.jpeg" // Replace with actual image URL
  },

    {
    name: "Dp Student",
    profile: "#",
    isImage: true,
    image: "./testimonials/5.jpeg" // Replace with actual image URL
  },
    {
    name: "Dp Student",
    profile: "#",
    isImage: true,
    image: "./testimonials/6.jpeg" // Replace with actual image URL
  },

  
  {
     name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "./testimonials/7.jpeg" 
  },
 {
     name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "./testimonials/8.jpeg" 
  },
 {
    name: "Dp Student",
    profile: "#",
    isImage: true,
  
      image: "./testimonials/9.jpeg" 
  },
   {
      name: "Dp Student",
    profile: "#",
    isImage: true,
   
      image: "./testimonials/10.jpeg" 
  },
   {
     name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "./testimonials/11.jpeg" 
  },
   {
      name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "./testimonials/12.jpeg" 
  },
   {
      name: "Dp Student",
    profile: "#",
    isImage: true,
   
      image: "./testimonials/13.jpeg" 
  },
   {
      name: "Dp Student",
    profile: "#",
    isImage: true,

      image: "./testimonials/14.jpeg" 
  },
   {
      name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "./testimonials/15.jpeg" 
  },
   {
     name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "./testimonials/16.jpeg" 
  },
   {
      name: "Dp Student",
    profile: "#",
    isImage: true,
   
      image: "./testimonials/17.jpeg" 
  },
    {
     name: "Dp Student",
    profile: "#",
    isImage: true,
  
      image: "./testimonials/18.jpeg" 
  },
    {
      name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "./testimonials/19.jpeg" 
  },
    {
     name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "./testimonials/20.jpeg" 
  },
    {
     name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "./testimonials/21.jpeg" 
  },
    {
      name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "./testimonials/22.jpeg" 
  },
    {
      name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "./testimonials/23.jpeg" 
  },
    {
      name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "./testimonials/24.jpeg" 
  },
    {
      name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "./testimonials/25.jpeg" 
  },
    {
     name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "./testimonials/26.jpeg" 
  },
    {
      name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "./testimonials/27.jpeg" 
  },
    {
      name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "./testimonials/28.jpeg" 
  }, {
      name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "./testimonials/29.jpeg" 
  },
  {
      name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "./testimonials/30.png" 
  },
  {
      name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "./testimonials/30.png" 
  },
   {
      name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "./testimonials/31.png" 
  },

 {
      name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "./testimonials/32.png" 
  },

  {
      name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "./testimonials/33.jpeg" 
  },


    {
      name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "./testimonials/57.jpeg" 
  },
   {
      name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "./testimonials/58.jpeg" 
  },


  {
      name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "./testimonials/60.jpeg" 
  },
  {
      name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "./testimonials/61.jpeg" 
  },
];

export default Testimonials;
