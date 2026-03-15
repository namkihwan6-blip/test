import Header from "@/components/Header";
import Hero from "@/components/sections/Hero";
import ProblemSolution from "@/components/sections/ProblemSolution";
import PropertyHighlight from "@/components/sections/PropertyHighlight";
import LegalInfo from "@/components/sections/LegalInfo";
import SocialProof from "@/components/sections/SocialProof";
import QnASection from "@/components/sections/QnASection";
import ConsultationForm from "@/components/sections/ConsultationForm";
import Footer from "@/components/sections/Footer";
import FloatingCTA from "@/components/FloatingCTA";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <section id="about">
        <ProblemSolution />
      </section>
      <PropertyHighlight />
      <LegalInfo />
      <SocialProof />
      <section id="qna">
        <QnASection />
      </section>
      <ConsultationForm />
      <Footer />
      <FloatingCTA />
    </>
  );
}
