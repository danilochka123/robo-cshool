import './Coaches.scss'
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import {Swiper, SwiperSlide} from "swiper/react";
import {Navigation, Scrollbar} from "swiper/modules";
import coachesData from "./coachesData.ts";
import CoachCard from "../../components/CoachCard";


const Coaches = () => {


  return (
    <section
      className='coaches container'
      id='coaches'
    >
      <h2 className='coaches__title'>Профессиональные тренеры</h2>

      <Swiper
        modules={[Navigation, Scrollbar]}
        spaceBetween={20}
        slidesPerView={1.3}
        navigation
        scrollbar={{ draggable: true }}
        className='swiper-coaches'
        breakpoints={{
          400: {
            slidesPerView: 1.6,
          },
          550: {
            slidesPerView: 2,
            spaceBetween: 30,
            allowTouchMove: true
          },
          1023: {
            slidesPerView: 3,
            spaceBetween: 50,
            allowTouchMove: false
          }
        }}
      >
        {coachesData.map((coach) => (
          <SwiperSlide key={coach.name}>
            <CoachCard img={coach.img} name={coach.name} direction={coach.direction}
                       education={coach.education} courses={coach.courses}
                       experience={coach.experience} awards={coach.awards}/>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}

export default Coaches