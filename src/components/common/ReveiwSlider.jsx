import React from "react"
import ReactStars from "react-rating-stars-component"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/free-mode"
import "swiper/css/pagination"
import "../../App.css"
import { FaStar } from "react-icons/fa"
import { Autoplay, FreeMode, Pagination } from "swiper"

// Static reviews data
const staticReviews = [
  {
    user: {
      firstName: "John",
      lastName: "Doe",
      image: "https://api.dicebear.com/5.x/initials/svg?seed=John Doe"
    },
    course: {
      courseName: "Web Development"
    },
    review: "Excellent course! The instructor explains everything clearly and the projects are very practical. I learned so much in just a few weeks.",
    rating: 4.8
  },
  {
    user: {
      firstName: "Sarah",
      lastName: "Smith",
      image: "https://api.dicebear.com/5.x/initials/svg?seed=Sarah Smith"
    },
    course: {
      courseName: "Data Science"
    },
    review: "Amazing learning experience. The course structure is well organized and the hands-on projects really help solidify the concepts.",
    rating: 4.9
  },
  {
    user: {
      firstName: "Mike",
      lastName: "Johnson",
      image: "https://api.dicebear.com/5.x/initials/svg?seed=Mike Johnson"
    },
    course: {
      courseName: "React Development"
    },
    review: "Best online course I've taken! The instructor is knowledgeable and the community support is fantastic. Highly recommended!",
    rating: 5.0
  },
  {
    user: {
      firstName: "Emily",
      lastName: "Brown",
      image: "https://api.dicebear.com/5.x/initials/svg?seed=Emily Brown"
    },
    course: {
      courseName: "Python Programming"
    },
    review: "Great course for beginners. The step-by-step approach makes complex topics easy to understand. Perfect for starting your coding journey.",
    rating: 4.7
  },
  {
    user: {
      firstName: "Alex",
      lastName: "Wilson",
      image: "https://api.dicebear.com/5.x/initials/svg?seed=Alex Wilson"
    },
    course: {
      courseName: "JavaScript Fundamentals"
    },
    review: "Outstanding course! The instructor's teaching style is engaging and the practical examples really help understand complex concepts.",
    rating: 4.9
  },
  {
    user: {
      firstName: "Lisa",
      lastName: "Garcia",
      image: "https://api.dicebear.com/5.x/initials/svg?seed=Lisa Garcia"
    },
    course: {
      courseName: "Full Stack Development"
    },
    review: "Comprehensive and well-structured course. The projects are challenging but rewarding. I feel confident in my skills now!",
    rating: 4.8
  }
]

function ReviewSlider() {
  const truncateWords = 20

  return (
    <div className="w-full max-w-maxContent mx-auto px-4">
      <div className="py-8">
        <Swiper
          slidesPerView={1}
          spaceBetween={20}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 30,
            },
          }}
          modules={[Autoplay]}
          className="review-swiper"
        >
          {staticReviews.map((review, i) => {
            return (
              <SwiperSlide key={i}>
                <div className="bg-richblack-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-richblack-700">
                  {/* Header with user info */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className="relative">
                      <img
                        src={review?.user?.image}
                        alt={`${review?.user?.firstName} ${review?.user?.lastName}`}
                        className="h-12 w-12 rounded-full object-cover border-2 border-yellow-50"
                      />
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-caribbeangreen-500 rounded-full border-2 border-richblack-800"></div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-richblack-5 text-lg">
                        {`${review?.user?.firstName} ${review?.user?.lastName}`}
                      </h3>
                      <p className="text-sm text-richblack-300">
                        {review?.course?.courseName}
                      </p>
                    </div>
                  </div>

                  {/* Review text */}
                  <div className="mb-4">
                    <p className="text-richblack-25 leading-relaxed text-base">
                      "{review?.review.split(" ").length > truncateWords
                        ? `${review?.review
                            .split(" ")
                            .slice(0, truncateWords)
                            .join(" ")}...`
                        : review?.review}"
                    </p>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-yellow-50 font-bold text-lg">
                        {review.rating.toFixed(1)}
                      </span>
                      <ReactStars
                        count={5}
                        value={review.rating}
                        size={18}
                        edit={false}
                        activeColor="#ffd700"
                        emptyIcon={<FaStar />}
                        fullIcon={<FaStar />}
                      />
                    </div>
                    <div className="text-richblack-400 text-sm">
                      ⭐ Verified
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            )
          })}
        </Swiper>
      </div>
    </div>
  )
}

export default ReviewSlider