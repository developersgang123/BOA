import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import workSpace from '../../../assets/workplace.jpg';
import './TestimonialSlider.css'
// Define testimonial structure
interface Testimonial {
    name: string;
    feedback: string;
    img: string;
    job: string
}

// Sample testimonials
const testimonials: Testimonial[] = [
    { name: 'John Doe', feedback: 'Be sure to invest with the right company always. There is no doubt about the credibility of this company. A very big Thank You to the Management.', img: '/1.jpg', job: 'Entrepreneur' },
    { name: 'Robert Brown', feedback: 'The focus on Bitcoin, Oil, and Agriculture makes it easy to understand where my money is working. The plans are clear and consistent.', img: '/3.jpg', job: 'Business Owner' },
    { name: 'Jane Smith', feedback: 'Amazing support and quick responses. The team helped me choose a plan and I can track everything easily.', img: '/2.jpg', job: 'Manager' },
];

const TestimonialSlider: React.FC = () => {
    return (
        <div className="relative w-full h-[550px] flex items-center justify-center bg-cover bg-center bg-no-repeat mt-[40px]" style={{ backgroundImage: `url(${workSpace})` }}>
            <div className="absolute inset-0 bg-[#0B1118] opacity-80"></div>
            <div className='w-[70%] h-[100%] flex flex-col items-center justify-center max-[650px]:w-full'>
                <span className='py-[40px] z-[2]'>
                    <p className='text-[12px] uppercase tracking-[0.35em] text-[#7F8B99] text-center'>Testimonial</p>
                    <p className='text-[46px] text-[#F7F3EA] font-semibold max-[650px]:text-[36px]'>What Clients Say</p>
                </span>
                <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    spaceBetween={40}
                    loop={true}
                    autoplay={{ delay: 3000, disableOnInteraction: false }}
                    breakpoints={{
                        1024: {
                            slidesPerView: 3,
                            spaceBetween: 30,
                        },
                        768: {
                            slidesPerView: 2,
                            spaceBetween: 20,
                        },
                        650: {
                            slidesPerView: 1,
                            spaceBetween: 10,
                        },
                    }}
                    className="swiper-container w-[100%] max-[650px]:w-full"
                >
                    {testimonials.map((testimonial, index) => (
                        <SwiperSlide key={index} className='w-[100%]'>
                            <div className="shadow-lg w-[300px] max-[650px]:w-full">
                                <div className='p-6 bg-[#111A23] border border-[#263342] rounded-[16px] h-[250px] w-full flex items-center max-[650px]:w-[90%]'>
                                    <p className="text-[#9DB0C3]">{testimonial.feedback}</p>
                                </div>
                                <div className='mt-[20px] flex gap-[10px]'>
                                    <img src={testimonial?.img} alt="" className='w-[50px] h-[50px] rounded-full' />
                                    <span>
                                        <p className='text-[#F7F3EA]'>{testimonial.name}</p>
                                        <p className='font-light text-[14px] text-[#9DB0C3]'>{testimonial.job}</p>
                                    </span>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    );
};

export default TestimonialSlider;
