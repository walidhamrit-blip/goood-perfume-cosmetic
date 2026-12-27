import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  ArticleModal,
  BackToTop,
  CartDrawer,
  CinemaOverlay,
  CursorRing,
  Preloader,
  QuickView,
  ScrollProgress,
  SearchOverlay,
  Toast,
} from "@/components/Overlays";
import { Hero } from "@/sections/Hero";
import { MarqueeBand, NewArrivals, StorySection } from "@/sections/Story";
import {
  BannerSection,
  CategoriesSection,
  JournalSection,
  ProductsSection,
  PromoRitual,
  ServicesStrip,
  TestimonialsSection,
} from "@/sections/Shop";

export function Site() {
  return (
    <div className="relative min-h-screen bg-paper text-ink">
      <ScrollProgress />
      <Preloader />
      <Header />

      <main>
        <Hero />
        <MarqueeBand />
        <NewArrivals />
        <StorySection />
        <ProductsSection />
        <PromoRitual />
        <ServicesStrip />
        <CategoriesSection />
        <TestimonialsSection />
        <BannerSection />
        <JournalSection />
      </main>

      <Footer />

      {/* Overlays & cinematic layers */}
      <SearchOverlay />
      <QuickView />
      <ArticleModal />
      <CartDrawer />
      <CinemaOverlay />
      <Toast />
      <BackToTop />
      <CursorRing />

      <div className="film-grain" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />
    </div>
  );
}
