"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import { Code, Globe, Headphones, Search, Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="mediumLarge"
        sizing="medium"
        background="circleGradient"
        cardStyle="gradient-bordered"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Нүүр",
          id: "#hero",
        },
        {
          name: "Үйлчилгээ",
          id: "#services",
        },
        {
          name: "Портфолио",
          id: "#portfolio",
        },
        {
          name: "Бидний тухай",
          id: "#why-us",
        },
        {
          name: "Холбоо барих",
          id: "#contact",
        },
      ]}
      brandName="ELITE DESIGN"
      button={{
        text: "Захиалах",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "gradient-bars",
      }}
      title="Таны бизнесийг интернэтэд харагдуулна"
      description="Бид таны алсын харааг гайхалтай вэбсайтаар бодит болгодог. Luxury, clean, орчин үеийн вэб дизайны шийдлийг санал болгож байна."
      buttons={[
        {
          text: "Үйлчилгээг харах",
          href: "#services",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/woman-employee-looking-startup-analytics-pc_482257-74478.jpg"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/diverse-people-discussing-marketing-statistics-online-videocall-meeting-conference-working-time-company-strategy-startup-office-remote-employees-preparing-investment-graph_482257-66467.jpg",
          alt: "Team member 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-office-space-cartoon-style_23-2151043243.jpg",
          alt: "Team member 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/modern-workspace-with-digital-display_482257-119281.jpg",
          alt: "Team member 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/empty-ai-tech-agency-workspace-providing-custom-software-development-services_482257-120228.jpg",
          alt: "Team member 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/desk-flat-lay-with-tablet_52683-86163.jpg",
          alt: "Team member 5",
        },
      ]}
      avatarText="Бидний баг таныг хүлээж байна"
      marqueeItems={[
        {
          type: "text-icon",
          text: "Premium Design",
          icon: Sparkles,
        },
        {
          type: "text-icon",
          text: "Scalable Code",
          icon: Code,
        },
        {
          type: "text-icon",
          text: "SEO Optimized",
          icon: Search,
        },
        {
          type: "text-icon",
          text: "Global Reach",
          icon: Globe,
        },
        {
          type: "text-icon",
          text: "24/7 Support",
          icon: Headphones,
        },
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <PricingCardThree
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      plans={[
        {
          id: "p1",
          name: "Landing Page",
          price: "1.5M+",
          features: [
            "Responsive дизайн",
            "Хурдан ачааллалт",
            "UX/UI дизайн",
          ],
          buttons: [
            {
              text: "Захиалах",
              href: "#contact",
            },
          ],
        },
        {
          id: "p2",
          name: "E-commerce",
          price: "3.5M+",
          features: [
            "Төлбөрийн систем",
            "Бүтээгдэхүүний каталог",
            "Хэрэглэгчийн удирдлага",
          ],
          buttons: [
            {
              text: "Захиалах",
              href: "#contact",
            },
          ],
        },
        {
          id: "p3",
          name: "Corporate",
          price: "5.0M+",
          features: [
            "CMS удирдлага",
            "Олон хэлний дэмжлэг",
            "Аюулгүй байдал",
          ],
          buttons: [
            {
              text: "Захиалах",
              href: "#contact",
            },
          ],
        },
      ]}
      title="Бидний үйлчилгээ"
      description="Таны хэрэгцээнд тохирсон мэргэжлийн шийдлүүд."
    />
  </div>

  <div id="portfolio" data-section="portfolio">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "i1",
          brand: "Fashion",
          name: "Luxury Style Brand",
          price: "Showcase",
          rating: 5,
          reviewCount: "10",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-device-table_23-2150994346.jpg",
        },
        {
          id: "i2",
          brand: "Real Estate",
          name: "Estate Gallery",
          price: "Showcase",
          rating: 5,
          reviewCount: "12",
          imageSrc: "http://img.b2bpic.net/free-photo/architect-finishing-home-schematics-after-collaborating-with-engineers-ensure-designs-meet-client_482257-133033.jpg",
        },
        {
          id: "i3",
          brand: "Lifestyle",
          name: "Travel Booking",
          price: "Showcase",
          rating: 5,
          reviewCount: "8",
          imageSrc: "http://img.b2bpic.net/free-vector/wedding-celebration-landing-page-with-hand-drawn-golden-floral-elements_79603-459.jpg",
        },
      ]}
      title="Бидний ажил"
      description="Бидний хийж гүйцэтгэсэн сонгогдсон төслүүд."
    />
  </div>

  <div id="why-us" data-section="why-us">
      <FeatureCardThree
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={false}
      features={[
        {
          title: "Modern Дизайн",
          description: "Сүүлийн үеийн трендэд нийцсэн luxury харагдац.",
          imageSrc: "http://img.b2bpic.net/free-photo/date-night-ideas-valantine-romance-heart-love-passion-concept_53876-133732.jpg",
        },
        {
          title: "UX/UI Мэргэжлийн",
          description: "Хэрэглэгчид ээлтэй, ойлгомжтой бүтэц.",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-fashion-designer-s-office_23-2151273031.jpg",
        },
        {
          title: "Хурдны оновчлол",
          description: "SEO-д ээлтэй, хурдан ажиллах вэбсайт.",
          imageSrc: "http://img.b2bpic.net/free-psd/marketing-agency-template-design_23-2150783193.jpg",
        },
        {
          title: "Байнгын дэмжлэг",
          description: "Вэбсайт ашиглалтад орсноос хойш ч хамт.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-bright-bent-papers_23-2148428693.jpg",
        },
      ]}
      title="Биднийг сонгох шалтгаан"
      description="Бид зөвхөн вэб хийдэггүй, бид бизнесийг өсгөдөг."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Холбоо барих"
      title="Таны бизнесийг эхлүүлье"
      description="Бидэнтэй холбогдон үнийн санал аваарай."
      buttonText="Илгээх"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="ELITE DESIGN"
      columns={[
        {
          title: "Холбоос",
          items: [
            {
              label: "Нүүр",
              href: "#hero",
            },
            {
              label: "Үйлчилгээ",
              href: "#services",
            },
          ],
        },
        {
          title: "Холбоо барих",
          items: [
            {
              label: "Утас: +976 9900 0000",
              href: "tel:+97699000000",
            },
            {
              label: "И-мэйл: info@elitedesign.mn",
              href: "mailto:info@elitedesign.mn",
            },
          ],
        },
      ]}
      copyrightText="© 2025 ELITE DESIGN | Бүх эрх хуулиар хамгаалагдсан"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
