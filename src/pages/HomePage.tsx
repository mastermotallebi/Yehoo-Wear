import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, ArrowLeft, Sparkles } from 'lucide-react';
import { BRAND } from '../data/brand';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { QUAD_BANNERS, CATEGORY_SPOTLIGHT_BANNERS } from '../data/banners';
import { useStore } from '../context/StoreContext';
import { StoryBar } from '../components/StoryBar';
import { HeroSlider } from '../components/HeroSlider';
import { SectionHeader } from '../components/SectionHeader';
import { HorizontalProductCarousel } from '../components/HorizontalProductCarousel';
import { BestSellersGrid } from '../components/BestSellersGrid';
import { RecentlyViewedSection } from '../components/RecentlyViewedSection';
import { BrandsMarquee } from '../components/BrandsMarquee';
import { MagazineSection } from '../components/MagazineSection';
import { AdvantagesAndFooter } from '../components/AdvantagesAndFooter';
import { toPersianDigits } from '../utils/format';

import hoodiePatchworkImg from '../assets/images/yehoo_hoodie_patchwork_1797690263023.jpg';

export function HomePage() {
  const navigate = useNavigate();
  const { activeCategory, setActiveCategory } = useStore();
  const [availabilityFilter, setAvailabilityFilter] = useState<'all' | 'available' | 'sold'>('all');

  const specialOffers = useMemo(
    () => PRODUCTS.filter((p) => p.isSpecialOffer),
    []
  );

  const filteredCatalog = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const catMatch = activeCategory === 'all' || p.categoryId === activeCategory;
      if (!catMatch) return false;
      const isAvailable = p.variants.some((v) => v.stock > 0);
      if (availabilityFilter === 'available') return isAvailable;
      if (availabilityFilter === 'sold') return !isAvailable;
      return true;
    });
  }, [activeCategory, availabilityFilter]);

  const knitAndAccessories = useMemo(
    () => PRODUCTS.filter((p) => p.categoryId === 'knitwear' || p.categoryId === 'accessories'),
    []
  );

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      {/* 1. Circular Stories Row */}
      <StoryBar />

      {/* 2. Main Multi-Slide Hero Banner */}
      <HeroSlider />

      {/* 3. Dark One-of-a-Kind Selected Drops Section with Top Curved Notch */}
      <section
        id="special-offers-section"
        className="relative bg-[var(--brand-dark)] text-[var(--brand-cream)] pt-10 pb-10 sm:pb-12"
      >
        {/* Top Warm-to-Dark Curved Dip */}
        <div
          className="absolute top-0 inset-x-0 flex justify-center pointer-events-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 44"
            className="w-full h-8 sm:h-11 text-[var(--brand-background)] fill-current"
            preserveAspectRatio="none"
          >
            <path d="M0,0 L1440,0 L1440,8 C1100,8 920,8 820,8 C760,8 745,38 720,38 C695,38 680,8 620,8 C520,8 340,8 0,8 Z" />
          </svg>
        </div>

        <button
          type="button"
          onClick={() => scrollToSection('quad-banners-section')}
          aria-label="رفتن به بخش بعدی"
          className="absolute top-1 left-1/2 -translate-x-1/2 z-10 w-8 h-6 flex items-center justify-center text-[var(--brand-primary)] hover:translate-y-0.5 transition-transform cursor-pointer"
        >
          <ChevronDown className="w-4 h-4" />
        </button>

        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8 pt-4">
          <div className="text-center mb-5 sm:mb-6">
            <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight">
              تک‌نسخه‌های منتخب {BRAND.persianName}
            </h2>
            <p className="text-xs text-[var(--brand-cream)]/70 mt-1">
              آیتم‌های متفاوت با موجودی محدود — «{BRAND.slogan}»
            </p>
          </div>

          <div className="flex justify-end mb-4">
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setAvailabilityFilter('all');
                scrollToSection('catalog-section');
              }}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[var(--brand-cream)]/85 hover:text-white transition-colors cursor-pointer"
            >
              <span>مشاهده همه</span>
              <span className="w-7 h-7 rounded-lg bg-[var(--brand-cream)] text-[var(--brand-dark)] inline-flex items-center justify-center">
                <ArrowLeft className="w-4 h-4" />
              </span>
            </button>
          </div>

          <HorizontalProductCarousel
            products={specialOffers}
            highlightFirst
            arrowTone="dark"
          />
        </div>
      </section>

      {/* 4. Four Brand Promo Cards (4-col desktop, 2x2 mobile) */}
      <section id="quad-banners-section" className="py-8 sm:py-10">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {QUAD_BANNERS.map((banner) => (
              <button
                key={banner.id}
                type="button"
                onClick={() => {
                  setActiveCategory(banner.categoryId);
                  setAvailabilityFilter('all');
                  scrollToSection('catalog-section');
                }}
                className={`group relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-br ${banner.surfaceGradient} text-[var(--brand-cream)] text-right p-4 sm:p-5 h-44 sm:h-56 flex flex-col justify-between shadow-sm hover:shadow-lg transition-all cursor-pointer`}
              >
                <div className="relative z-10 max-w-[75%]">
                  <span className="text-[10px] sm:text-xs font-semibold text-[#e6c8b9]">
                    {banner.tag}
                  </span>
                  <h3 className="text-sm sm:text-base font-extrabold mt-1 leading-snug">
                    {banner.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[var(--brand-cream)]/80 mt-1">
                    {banner.subtitle}
                  </p>
                </div>

                <div className="relative z-10 inline-flex items-center gap-1 text-[11px] font-bold text-[var(--brand-cream)]/90 group-hover:text-white">
                  <span>مشاهده آیتم‌ها</span>
                  <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
                </div>

                <div className="absolute -bottom-3 -left-3 w-28 h-28 sm:w-36 sm:h-36 rounded-2xl bg-[#F5F2EB] overflow-hidden shadow-lg transform rotate-6 group-hover:rotate-3 transition-transform border border-white/20">
                  <img
                    src={banner.image}
                    alt={banner.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Main Products Row with Side Promo Card, Category Tabs & Stock Filter */}
      <section id="catalog-section" className="py-4 sm:py-6">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
          <SectionHeader
            title={`کالکشن ${BRAND.persianName}`}
            subtitle={`${toPersianDigits(filteredCatalog.length)} آیتم`}
            actionLabel="نمایش همه"
            onAction={() => {
              setActiveCategory('all');
              setAvailabilityFilter('all');
            }}
          />

          {/* Interactive Category & Availability Filter Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-2">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                      isActive
                        ? 'bg-[var(--brand-primary)] text-[var(--brand-cream)] border-[var(--brand-primary)] shadow-xs'
                        : 'bg-[var(--brand-surface)] text-[var(--brand-text)] border-[var(--brand-border)] hover:border-[var(--brand-primary)]/50'
                    }`}
                  >
                    {cat.title}
                  </button>
                );
              })}
            </div>

            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[var(--brand-surface-alt)] border border-[var(--brand-border)] self-start sm:self-auto shrink-0">
              {[
                { id: 'all', label: 'همه' },
                { id: 'available', label: 'موجود' },
                { id: 'sold', label: 'فروخته‌شده' },
              ].map((opt) => {
                const active = availabilityFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAvailabilityFilter(opt.id as 'all' | 'available' | 'sold')}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[var(--brand-surface)] text-[var(--brand-primary)] shadow-xs'
                        : 'text-[var(--brand-muted)] hover:text-[var(--brand-text)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredCatalog.length === 0 ? (
            <div className="bg-[var(--brand-surface)] rounded-2xl border border-dashed border-[var(--brand-border)] p-8 text-center">
              <p className="text-sm font-bold text-[var(--brand-text)]">
                آیتمی با این فیلتر یافت نشد
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  setAvailabilityFilter('all');
                }}
                className="mt-3 px-4 py-2 rounded-xl bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] text-xs font-bold cursor-pointer"
              >
                نمایش همه آیتم‌ها
              </button>
            </div>
          ) : (
            <HorizontalProductCarousel
              products={filteredCatalog}
              promoBanner={
                <button
                  type="button"
                  onClick={() => navigate('/product/yehoo-cord-jacket')}
                  className="w-full rounded-[22px] bg-gradient-to-b from-[#773b3a] via-[#6a3231] to-[#562625] text-[var(--brand-cream)] p-5 flex flex-col justify-between text-center shadow-md hover:shadow-xl transition-shadow cursor-pointer"
                >
                  <div className="space-y-2">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-white/15 mx-auto">
                      <Sparkles className="w-6 h-6" strokeWidth={1.6} />
                    </span>
                    <h3 className="text-base sm:text-lg font-extrabold leading-snug">
                      تک‌نسخه‌های {BRAND.persianName}
                    </h3>
                    <p className="text-[11px] text-[var(--brand-cream)]/80 leading-relaxed">
                      هر لباس فقط یک داستان دارد؛ قبل از اتمام موجودی ببین
                    </p>
                  </div>

                  <div className="mt-4 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[var(--brand-cream)] text-[var(--brand-dark)] text-xs font-bold">
                    <span>کت زرشکی</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </div>
                </button>
              }
            />
          )}
        </div>
      </section>

      {/* 6. Popular Items Ranked Section */}
      <BestSellersGrid />

      {/* 7. Mid-Page Wide Brand Banner */}
      <section className="py-4 sm:py-6">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-l from-[#592827] via-[#6a3231] to-[#7a3c3b] text-[var(--brand-cream)] p-5 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
            <div className="text-center sm:text-right max-w-xl">
              <span className="text-[11px] sm:text-xs font-semibold text-[#e6c8b9]">
                انتخاب خلاقانه · تیراژ محدود {BRAND.persianName}
              </span>
              <h2 className="text-lg sm:text-2xl font-extrabold mt-1">
                هودی‌های تکه‌دوزی و آرشیو فروخته‌شده‌ها
              </h2>
              <p className="text-xs sm:text-sm text-[var(--brand-cream)]/85 mt-1.5 leading-relaxed">
                هر سایز موجودی مجزای خودش را دارد و آیتم‌های تک‌نسخه پس از فروش با برچسب شفاف «فروخته‌شده» در آرشیو نمایش داده می‌شوند.
              </p>
              <div className="mt-4 flex items-center justify-center sm:justify-start gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/product/yehoo-patch-hoodie')}
                  className="px-4 py-2 rounded-xl bg-[var(--brand-cream)] text-[var(--brand-dark)] hover:bg-white text-xs font-bold transition-colors cursor-pointer"
                >
                  مشاهده هودی تکه‌دوزی
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('all');
                    setAvailabilityFilter('sold');
                    scrollToSection('catalog-section');
                  }}
                  className="px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-[var(--brand-cream)] text-xs font-semibold transition-colors cursor-pointer"
                >
                  مشاهده آرشیو فروخته‌شده‌ها
                </button>
              </div>
            </div>

            <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-2xl bg-[#F5F2EB] overflow-hidden shadow-xl shrink-0">
              <img
                src={hoodiePatchworkImg}
                alt="هودی تکه‌دوزی یهو"
                loading="lazy"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. Two Category Spotlights + Knitwear & Accessories Row */}
      <section className="py-6 sm:py-8">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CATEGORY_SPOTLIGHT_BANNERS.map((spot) => (
              <button
                key={spot.id}
                type="button"
                onClick={() => {
                  setActiveCategory(spot.categoryId);
                  setAvailabilityFilter('all');
                  scrollToSection('catalog-section');
                }}
                className="group bg-[var(--brand-surface)] rounded-3xl border border-[var(--brand-border)] hover:border-[var(--brand-primary)]/50 p-5 sm:p-6 flex items-center justify-between gap-4 text-right shadow-xs hover:shadow-md transition-all cursor-pointer"
              >
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-extrabold text-[var(--brand-text)] group-hover:text-[var(--brand-primary)] transition-colors">
                    {spot.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--brand-muted)] mt-1">
                    {spot.subtitle}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--brand-primary)]">
                    <span>فیلتر این دسته</span>
                    <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
                  </span>
                </div>

                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-[#F5F2EB] shrink-0 overflow-hidden">
                  <img
                    src={spot.image}
                    alt={spot.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </button>
            ))}
          </div>

          <div>
            <SectionHeader
              title="بافت و اکسسوری‌های تکمیل‌کننده"
              subtitle="جلیقه، شال راه‌راه، کلاه بافت و کیف چهل‌تکه"
              actionLabel="مشاهده همه"
              onAction={() => {
                setActiveCategory('accessories');
                setAvailabilityFilter('all');
                scrollToSection('catalog-section');
              }}
            />
            <HorizontalProductCarousel products={knitAndAccessories} />
          </div>
        </div>
      </section>

      {/* 9. Recently Viewed (Real Tracking + Clean Empty State) */}
      <RecentlyViewedSection />

      {/* 10. Dual-Row Yehoo Style Lines Marquee */}
      <BrandsMarquee />

      {/* 11. Magazine / Journal */}
      <MagazineSection />

      {/* 12. Highlights & Footer */}
      <AdvantagesAndFooter />
    </main>
  );
}
