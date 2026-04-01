"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import { Award, Camera } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="mediumLarge"
        sizing="largeSmall"
        background="aurora"
        cardStyle="layered-gradient"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="solid"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Portfolio",
          id: "gallery",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Print"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "plain",
      }}
      title="Capturing Light, Preserving Time."
      description="Professional fine art photography and premium print gallery. Elevating your vision with museum-grade quality and timeless aesthetics."
      buttons={[
        {
          text: "View Gallery",
          href: "#gallery",
        },
        {
          text: "Book Session",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/concrete-pillar-building_250224-364.jpg"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/charming-woman-looks-into-camera-smiles-caucasian-short-haired-lady-black-jacket-laughing-posing-isolated_197531-18517.jpg",
          alt: "Client 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/fashion-portrait-young-elegant-woman_1328-4107.jpg",
          alt: "Client 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-soaking-up-sun-with-blanket-while-out-nature_23-2148648046.jpg",
          alt: "Client 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-businessman-with-tie_1098-2867.jpg",
          alt: "Client 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/charming-woman-looks-into-camera-smiles-caucasian-short-haired-lady-black-jacket-laughing-posing-isolated_197531-18517.jpg",
          alt: "Client 5",
        },
      ]}
      avatarText="Trusted by 500+ collectors"
      marqueeItems={[
        {
          type: "text",
          text: "Museum Grade",
        },
        {
          type: "text-icon",
          text: "Fine Art",
          icon: Award,
        },
        {
          type: "text",
          text: "Limited Edition",
        },
        {
          type: "text-icon",
          text: "Professional",
          icon: Camera,
        },
        {
          type: "text",
          text: "Timeless",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyThree
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "1",
          title: "Precision Focus",
          tags: [
            "Photography",
            "Technical",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/extreme-close-up-yellow-petal-blue-water_23-2148256548.jpg",
        },
        {
          id: "2",
          title: "Premium Materials",
          tags: [
            "Print",
            "Quality",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/young-handsome-man-palm-leaf-yellow-scene_23-2148184708.jpg",
        },
        {
          id: "3",
          title: "Artistic Vision",
          tags: [
            "Creativity",
            "Style",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/sideways-man-with-space-projection_23-2148261299.jpg",
        },
      ]}
      title="Why Print Gallery"
      description="Excellence in every frame, detail, and delivery."
    />
  </div>

  <div id="gallery" data-section="gallery">
      <ProductCardThree
      animationType="scale-rotate"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Urban Echoes",
          price: "$450",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-styled-small-entryway_23-2150712907.jpg",
        },
        {
          id: "p2",
          name: "Timeless Portraits",
          price: "$600",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-flowers-seen-humidity-glass_23-2149453581.jpg",
        },
        {
          id: "p3",
          name: "Street Pulse",
          price: "$350",
          imageSrc: "http://img.b2bpic.net/free-vector/watercolor-shapes-cover-design_52683-45350.jpg",
        },
      ]}
      title="Curated Collections"
      description="Explore our limited edition fine art prints, carefully selected for excellence."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="depth-3d"
      textboxLayout="split"
      gridVariant="asymmetric-60-wide-40-narrow"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Elena Vance",
          role: "Collector",
          company: "FineArts Co",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/charming-woman-looks-into-camera-smiles-caucasian-short-haired-lady-black-jacket-laughing-posing-isolated_197531-18517.jpg?_wi=1",
        },
        {
          id: "2",
          name: "Marcus Thorne",
          role: "Designer",
          company: "Design Studio",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/fashion-portrait-young-elegant-woman_1328-4107.jpg",
        },
        {
          id: "3",
          name: "Sarah Jenson",
          role: "Artist",
          company: "Creative Lab",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-soaking-up-sun-with-blanket-while-out-nature_23-2148648046.jpg",
        },
        {
          id: "4",
          name: "Liam Brooks",
          role: "Curator",
          company: "Gallery X",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-businessman-with-tie_1098-2867.jpg",
        },
        {
          id: "5",
          name: "Sofia Chen",
          role: "Architect",
          company: "Studio Urban",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/charming-woman-looks-into-camera-smiles-caucasian-short-haired-lady-black-jacket-laughing-posing-isolated_197531-18517.jpg?_wi=2",
        },
      ]}
      title="Voices of Print"
      description="Hear what our clients say about their gallery experience."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      title="Start Your Story"
      description="Let's capture your unique moment. Contact us for inquiries or bookings."
      tag="Inquiry"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      columns={[
        {
          title: "Navigation",
          items: [
            {
              label: "Portfolio",
              href: "#gallery",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Print Gallery. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
