import { Swiper, SwiperSlide } from "swiper/react";
import { reviews } from "../../utils/reviews";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { Pagination, Navigation } from "swiper/modules";
import { Rating } from "../../components/Rating";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2"; 

export const Testimonials = () => {
  return (
    <section className="section-container px-8 relative group"> 
      <div>
        <h3 className="uppercase text-lg font-semibold text-primary mb-4">
          Materials
        </h3>
        <h2 className="capitalize text-4xl font-bold lg:w-1/2 mb-4">
          Our Client Reviews
        </h2>
      </div>

      <button className="review-swiper-button-prev absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white text-black hover:bg-primary hover:text-white border border-primary w-10 h-10 flex items-center justify-center rounded-full shadow-md cursor-pointer transition-all duration-200">
        <HiChevronLeft className="text-xl" />
      </button>
      
      <button className="review-swiper-button-next absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white text-black hover:bg-primary hover:text-white border border-primary w-10 h-10 flex items-center justify-center rounded-full shadow-md cursor-pointer transition-all duration-200">
        <HiChevronRight className="text-xl" />
      </button>

      {/* review card */}
      <Swiper
        slidesPerView={1}
        spaceBetween={10}
        pagination={{
          clickable: true,
        }}
        navigation={{
          prevEl: ".review-swiper-button-prev",
          nextEl: ".review-swiper-button-next",
        }}
        breakpoints={{
          640: { slidesPerView: 1, spaceBetween: 20 },
          768: { slidesPerView: 2, spaceBetween: 40 },
          1024: { slidesPerView: 3, spaceBetween: 20 },
        }}
        modules={[Pagination, Navigation]}
        className="mySwiper"
      >
        {reviews.map((review, index) => (
          <SwiperSlide
            key={index}
            className="bg-no-repeat bg-cover rounded-lg"
            style={{ backgroundImage: `url(${review.coverImg})` }}
          >
            <div className="md:min-h-136.75 flex justify-center items-center mb-4">
              <div className="mt-16 mb-5 bg-white border rounded-xl md:w-4/5 w-full p-4 relative">
                <img 
                  src={review.image} 
                  alt="" 
                  className="size-20 absolute -top-10 ring-2 ring-primary object-cover rounded-full left-1/2 -translate-x-1/2" 
                />
                <div className="mt-16 text-center">
                  <h3 className="text-lg font-semibold dark:text-black">{review.name}</h3>
                  <p className="mb-3 dark:text-black">Verified Customer</p>
                  <p className="text-gray-500 dark:text-black mb-4">{review.review}</p>
                  <div className="w-full mx-auto mb-2 flex items-center justify-center text-center">
                    <Rating rating={review.rating} />
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};