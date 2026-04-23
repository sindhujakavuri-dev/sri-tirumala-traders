import Hero            from '../components/Hero.jsx'
import QuickIntro      from '../components/QuickIntro.jsx'
import WhyChooseUs     from '../components/WhyChooseUs.jsx'
import IndustriesSection from '../components/IndustriesSection.jsx'
import Stats           from '../components/Stats.jsx'
import Testimonials    from '../components/Testimonials.jsx'
import FAQ             from '../components/FAQ.jsx'
import InquiryForm     from '../components/InquiryForm.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <QuickIntro />
      <WhyChooseUs />
      <IndustriesSection />
      <Stats />
      <Testimonials />
      <FAQ />
      <InquiryForm />
    </>
  )
}
