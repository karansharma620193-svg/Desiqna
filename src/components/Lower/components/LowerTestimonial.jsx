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

const initials = (name) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const SliderCard = ({ name, content, profile, image, isImage }) => {
  // If it's an image testimonial, render the image
  if (isImage) {
    return (
      <div className="flex-shrink-0 w-80 h-auto rounded-2xl overflow-hidden ring-1 ring-black/5 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.3)] hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.4)] hover:-translate-y-1.5 hover:rotate-[0.5deg] transition-all duration-300 bg-white">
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
    <div className="group relative flex-shrink-0 w-80 h-64 flex flex-col rounded-2xl bg-white ring-1 ring-gray-900/5 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.18)] hover:shadow-[0_24px_48px_-12px_rgba(217,119,6,0.4)] hover:-translate-y-1.5 transition-all duration-300 ease-out overflow-hidden">

      {/* Watermark quote mark */}
      <span className="pointer-events-none select-none absolute -top-6 -right-2 text-[9rem] font-serif font-black text-orange-500/[0.06] leading-none">
        &rdquo;
      </span>

      {/* Left accent rail */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-orange-400 via-red-400 to-orange-500" />

      <div className="relative flex flex-col h-full p-6 pl-7">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-br from-orange-400 to-red-500 text-white text-xs font-bold shrink-0 shadow-sm">
            {initials(name)}
          </div>
          <div className="flex items-center gap-1.5 min-w-0">
            <h6 className="font-semibold text-sm text-gray-900 truncate">{name}</h6>
            {profile !== "#" && (
              <a href={profile} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-600 transition-colors shrink-0">
                <FaLinkedin className="text-base" />
              </a>
            )}
          </div>
        </div>

        <p className="text-[0.9rem] font-serif italic text-gray-700 leading-relaxed flex-grow overflow-y-auto pr-1">
          {content}
        </p>

        <div className="w-8 h-0.5 bg-orange-300 rounded-full mt-3 group-hover:w-16 transition-all duration-300" />
      </div>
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
      image: "./testimonials/60.jpg" 
  },
  {
      name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "./testimonials/61.jpg" 
  },


  {
      name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "./testimonials/62.jpeg" 
  },
  {
      name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "./testimonials/63.jpeg" 
  },
  {
      name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "https://res.cloudinary.com/dg3djpzq2/image/upload/v1784035769/photo_6246544927605068398_y_iopdbh.jpg" 
  },
  {
      name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "https://res.cloudinary.com/dg3djpzq2/image/upload/v1786447073/tse_c47xfk.jpg" 
  },
  {
      name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "https://res.cloudinary.com/dg3djpzq2/image/upload/v1788413838/5_novtgq.jpg" 
  },
  {
      name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "https://res.cloudinary.com/dg3djpzq2/image/upload/v1788413838/4_ehnfr6.jpg" 
  },
   {
      name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "https://res.cloudinary.com/dg3djpzq2/image/upload/v1788413838/3_leuywb.jpg" 
  },
  {
      name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "https://res.cloudinary.com/dg3djpzq2/image/upload/v1788413838/1_ws2orq.jpg" 
  },
   {
      name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "https://res.cloudinary.com/dg3djpzq2/image/upload/v1788413838/2_mp2rvl.jpg" 
  },
{
      name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "https://res.cloudinary.com/dg3djpzq2/image/upload/v1786447073/tse_c47xfk.jpg" 
  },
  {
      name: "Dp Student",
    profile: "#",
    isImage: true,
      image: "https://res.cloudinary.com/dg3djpzq2/image/upload/v1788586570/jj_w6zemt.jpg" 
  },

  
];


export default Testimonials;