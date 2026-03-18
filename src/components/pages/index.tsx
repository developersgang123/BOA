import AirDropBanner from './airdropbanner';
import ForYou from './foryou';
import HeroPage from './hero';
import MarketSection from './market';
import Purpose from './purpose';
import TestimonialSlider from './Testimonial';
import WhyChooseUs from './whyus';
import Plans from './plans';
import Layout from './Layout';

const Entry = () => {
  return (
    <Layout>
      <HeroPage />
      <MarketSection />
      <Purpose />
      <WhyChooseUs />
      <Plans />
      <AirDropBanner />
      <TestimonialSlider />
      <ForYou />
    </Layout>
  );
};

export default Entry;
