
import { CTASection } from '@/components/ui/home/cta-section'
import { DoctorsPreview } from '@/components/ui/home/doctor-pre'
import { HeroSection } from '@/components/ui/home/hero-section'
import { ServicesPreview } from '@/components/ui/home/service-pri'
import { StatsSection } from '@/components/ui/home/status-section'
import { TestimonialsSection } from '@/components/ui/home/testromonils-section'


const HomePage = () => {
  return (
    <div>
    {/* <Header/> */}
    <HeroSection/>
    <StatsSection/>
    <ServicesPreview/>
    <DoctorsPreview/>
    <TestimonialsSection/>
    <CTASection/>
    {/* <Footer/> */}
    </div>
  )
}

export default HomePage