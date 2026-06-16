import { FaSearch } from "react-icons/fa";
import bannerImg from "../../assets/Hero_Img.png";
import { TooltipButton } from "../../components/TooltipButton";
import { BsMoon, BsSun } from "react-icons/bs";
import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";

export const Hero = () => {
  const {isDarkMode, toggleTheme} = useContext(ThemeContext);
  console.log(isDarkMode)
  return (
    <section
      className="h-screen relative bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url("${bannerImg}")` }}
    >
      <div className="pt-24 md:pt-44 px-2 text-center space-y-6 md:w-1/2 mx-auto">
        <h1 className="text-4xl lg:text-6xl font-medium text-white leading-snug lg:leading-tight">
          Make your interior more minimalistic & modern
        </h1>
        <p className="text-2xl font-normal text-white lg:w-1/2 mx-auto">
          Turn your room with panto into a lot more minimalist and modern with
          ease and speed
        </p>

        {/* search field */}
        <div className="relative inline-block z-30">
          <input
            type="text"
            placeholder="Search Furniture"
            className="w-full md:w-80 px-6 py-3 bg-white/15 rounded-full text-white border border-white/60 focus:outline-none focus:border-white/90 transition-colors duration-200 backdrop-blur-sm"
          />
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-primary text-white w-10 h-10 rounded-full flex items-center justify-center cursor-pointer">
            <FaSearch />
          </div>
        </div>
      </div>

      {/* bottom blur effect */}
      <div className="absolute inset-x-0 bottom-0 h-3/4 -mb-2 bg-linear-to-t from-white via-transparent to-transparent blur-sm" />

      <div className="absolute bottom-40 left-24 group">
        {/* hover button for displaiying tooltip box */}
      </div>

      <div className="hidden xl:block absolute bottom-40 left-24">
        <TooltipButton position="bottom" />
      </div>
      <div className="hidden xl:block absolute bottom-52 left-96">
        <TooltipButton position="bottom" />
      </div>
      <div className="hidden xl:block absolute bottom-24 right-205">
        <TooltipButton position="bottom" />
      </div>
      <div className="hidden xl:block absolute bottom-12 right-16">
        <TooltipButton position="bottom" />
      </div>

      {/* dark mode */}
      <div className="absolute bottom-18 right-16 z-40">
        <button onClick={toggleTheme} className="focus:outline-none font-bold text-lg p-5 bg-black rounded-full">
          {
            isDarkMode ? <BsSun className='text-yellow-300' /> : <BsMoon className="text-white" />
          }
        </button>
      </div>
    </section>
  );
};
