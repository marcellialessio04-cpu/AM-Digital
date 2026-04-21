import { Header } from "@/components/ui/navbar";
import ScrollExpandMedia from "@/components/blocks/scroll-expansion-hero";
import { HowIWork } from "@/components/ui/how-i-work";
import { Services } from "@/components/ui/services";
import { Faq } from "@/components/ui/faq";
import { Contact } from "@/components/ui/contact";
import { Footer } from "@/components/ui/footer-section";

export default function Home() {
  return (
    <>
      <Header />
      <ScrollExpandMedia
        mediaType="image"
        mediaSrc="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1280&q=80"
        bgImageSrc="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1920&q=80"
        title="AM Digital"
        date="Studio Creativo"
        scrollToExpand="Scorri per esplorare"
        textBlend
      >
        <HowIWork />
      </ScrollExpandMedia>
      <Services />
      <Faq />
      <Contact />
      <Footer />
    </>
  );
}
