import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Skills from '@/components/Skills';
import Education from '@/components/Education';
import FeaturedProject from '@/components/FeaturedProject';
import ProjectsGrid from '@/components/ProjectsGrid';
import ExperienceTimeline from '@/components/ExperienceTimeline';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* Hero / About */}
        <Hero />

        {/* Skills */}
        <Skills />

        {/* GermanPod Featured */}
        <FeaturedProject />

        {/* Other Projects */}
        <ProjectsGrid />

        {/* Experience Timeline */}
        <ExperienceTimeline />

        {/* Academic Background */}
        <Education />

        {/* Contact */}
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
