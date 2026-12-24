import {
  ArrowRight,
  Utensils,
  Milk,
  Dumbbell,
  Pill,
  CakeSlice,
  Coffee,
  Sprout,
  PlusCircle,
} from 'lucide-react';
import {
  BRAND_IMAGES,
  BUSINESS_FOCUS_HOME,
  CATEGORIES,
  INDUSTRIES,
} from '../data/catalogue';
import { SafeImage } from '../components/SafeImage';
import { RiverDivider } from '../components/RiverDivider';
import { CtaBand } from '../components/CtaBand';

interface HomePageProps {
  onNavigate: (hash: string) => void;
  onNotify: (message: string) => void;
}

const INDUSTRY_ICONS: Record<string, React.ReactNode> = {
  'food-processing': <Utensils className="w-[22px] h-[22px]" aria-hidden="true" />,
  'dairy-alternatives': <Milk className="w-[22px] h-[22px]" aria-hidden="true" />,
  'sports-nutrition': <Dumbbell className="w-[22px] h-[22px]" aria-hidden="true" />,
  nutraceuticals: <Pill className="w-[22px] h-[22px]" aria-hidden="true" />,
  'bakery-confectionery': <CakeSlice className="w-[22px] h-[22px]" aria-hidden="true" />,
  'food-beverage': <Coffee className="w-[22px] h-[22px]" aria-hidden="true" />,
  'plant-based-nutrition': <Sprout className="w-[22px] h-[22px]" aria-hidden="true" />,
  'functional-foods': <PlusCircle className="w-[22px] h-[22px]" aria-hidden="true" />,
};

export function HomePage({ onNavigate, onNotify }: HomePageProps) {
  function handleNav(e: React.MouseEvent<HTMLAnchorElement>, hash: string) {
    e.preventDefault();
    onNavigate(hash);
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-white overflow-hidden pt-10 pb-16 lg:pt-12 lg:pb-20" aria-labelledby="hero-heading">
        <div className="max-w-[1200px] mx-auto px-5 grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-8 lg:gap-12 items-center">
          <div className="max-w-[580px]">
            <p className="font-heading text-[13px] font-bold tracking-[0.04em] text-[#118a99] mb-2">
              B2B Food &amp; Nutritional Ingredient Supplier
            </p>
            <h1
              id="hero-heading"
              className="text-[clamp(2rem,3.8vw,2.85rem)] font-bold leading-[1.18] text-[#0f3a42] mb-4"
            >
              Ingredients for Food, Nutrition &amp; Wellness
            </h1>
            <p className="text-[17px] leading-[1.7] text-[#3d5a60] mb-6">
              Explore our diverse portfolio of nutritional, dairy, plant-based and functional ingredients for food, beverage, sports nutrition and nutraceutical applications.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#/products"
                onClick={(e) => handleNav(e, '#/products')}
                className="inline-flex items-center justify-center font-heading text-[15px] font-semibold min-h-[44px] px-5.5 rounded-[6px] bg-[#b3561f] hover:bg-[#994718] text-white whitespace-nowrap shrink-0 transition-colors duration-150"
              >
                Explore Our Products
              </a>
              <a
                href="#/contact"
                onClick={(e) => handleNav(e, '#/contact')}
                className="inline-flex items-center justify-center font-heading text-[15px] font-semibold min-h-[44px] px-5.5 rounded-[6px] bg-white border border-[#b9d1d5] text-[#0f3a42] hover:bg-[#f4fafa] hover:border-[#118a99] whitespace-nowrap shrink-0 transition-colors duration-150"
              >
                Contact Us
              </a>
            </div>
          </div>

          <div className="rounded-[14px] overflow-hidden border border-[#d8e6e8] shadow-[0_6px_20px_rgba(15,58,66,0.08)] aspect-[1672/941] bg-[#f4fafa]">
            <SafeImage
              src={BRAND_IMAGES.heroIngredients}
              alt="Assorted whey protein, dairy powder, amino acids, plant protein and cocoa powder in bowls alongside milk, soybeans and cocoa pods"
              loading="eager"
              width={1672}
              height={941}
              className="w-full h-full object-contain"
              fallbackLabel="Narmada Exim Ingredient Portfolio"
            />
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <RiverDivider fill="#f4fafa" variant="hero" />
        </div>
      </section>

      {/* Product Portfolio Section */}
      <section className="py-16 bg-[#f4fafa]" aria-labelledby="portfolio-heading">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="max-w-[700px] mb-10">
            <p className="font-heading text-[13px] font-bold tracking-[0.04em] text-[#118a99] mb-2">
              Product Categories
            </p>
            <h2
              id="portfolio-heading"
              className="text-[clamp(1.625rem,2.5vw,2.125rem)] font-bold text-[#0f3a42] mb-3"
            >
              Our Product Portfolio
            </h2>
            <p className="text-[17px] text-[#3d5a60] m-0">
              Seven specialized ingredient categories supporting food, beverage, dairy, sports nutrition and nutraceutical formulations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIES.map((category) => (
              <article
                key={category.id}
                className="group bg-white border border-[#d8e6e8] rounded-[10px] overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-[#118a99] hover:shadow-[0_6px_20px_rgba(15,58,66,0.08)]"
              >
                <a
                  href={`#/products?category=${category.id}`}
                  onClick={(e) => handleNav(e, `#/products?category=${category.id}`)}
                  className="block aspect-square overflow-hidden bg-[#f4fafa] border-b border-[#d8e6e8]"
                >
                  <SafeImage
                    src={category.image}
                    alt={category.imageAlt}
                    width={623}
                    height={623}
                    loading="lazy"
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    fallbackLabel={category.name}
                  />
                </a>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-[18px] font-bold text-[#0f3a42] mb-2">{category.name}</h3>
                  <p className="text-[15px] text-[#3d5a60] mb-4 flex-1">{category.description}</p>
                  <a
                    href={`#/products?category=${category.id}`}
                    onClick={(e) => handleNav(e, `#/products?category=${category.id}`)}
                    className="inline-flex items-center gap-2 font-heading text-[15px] font-semibold text-[#118a99] group-hover:text-[#b3561f] transition-colors whitespace-nowrap"
                  >
                    <span>Explore Products</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About Narmada Exim Preview */}
      <section className="py-16 bg-white" aria-labelledby="about-heading">
        <div className="max-w-[1200px] mx-auto px-5 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="rounded-[14px] overflow-hidden border border-[#d8e6e8] aspect-[4/3] bg-[#f4fafa]">
            <SafeImage
              src={BRAND_IMAGES.aboutIngredients}
              alt="Assorted dairy, plant protein, cocoa and amino acid ingredient samples in porcelain dishes"
              width={640}
              height={480}
              className="w-full h-full object-cover"
              fallbackLabel="About Narmada Exim"
            />
          </div>
          <div>
            <p className="font-heading text-[13px] font-bold tracking-[0.04em] text-[#118a99] mb-2">
              Who We Are
            </p>
            <h2
              id="about-heading"
              className="text-[clamp(1.625rem,2.5vw,2.125rem)] font-bold text-[#0f3a42] mb-4"
            >
              About Narmada Exim
            </h2>
            <p className="text-[16px] leading-[1.7] text-[#3d5a60] mb-6">
              Narmada Exim offers a diverse portfolio of ingredients for the food, beverage, dairy, sports nutrition and nutraceutical industries. Our product range brings together proteins, amino acids, dairy ingredients, cocoa powders and functional ingredients to address a wide variety of formulation and manufacturing requirements.
            </p>
            <a
              href="#/about"
              onClick={(e) => handleNav(e, '#/about')}
              className="inline-flex items-center justify-center font-heading text-[15px] font-semibold min-h-[44px] px-5.5 rounded-[6px] bg-[#118a99] hover:bg-[#0f3a42] text-white whitespace-nowrap shrink-0 transition-colors duration-150"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-16 bg-[#f4fafa]" aria-labelledby="industries-heading">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="max-w-[700px] mb-10">
            <p className="font-heading text-[13px] font-bold tracking-[0.04em] text-[#118a99] mb-2">
              Sector Coverage
            </p>
            <h2
              id="industries-heading"
              className="text-[clamp(1.625rem,2.5vw,2.125rem)] font-bold text-[#0f3a42] mb-3"
            >
              Industries We Serve
            </h2>
            <p className="text-[17px] text-[#3d5a60] m-0">
              Supporting manufacturers, procurement teams, distributors and nutrition brands across core food and wellness sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INDUSTRIES.map((industry) => (
              <div
                key={industry.id}
                className="bg-white border border-[#d8e6e8] rounded-[10px] p-5 flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-[6px] bg-[#e6f4f6] text-[#118a99] flex items-center justify-center shrink-0">
                  {INDUSTRY_ICONS[industry.id]}
                </div>
                <div>
                  <h3 className="font-heading text-[16px] font-bold text-[#0f3a42] mb-1">
                    {industry.name}
                  </h3>
                  <p className="text-[14px] leading-snug text-[#3d5a60] m-0">
                    {industry.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Focus */}
      <section className="py-16 bg-white" aria-labelledby="focus-heading">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="max-w-[700px] mb-10">
            <p className="font-heading text-[13px] font-bold tracking-[0.04em] text-[#118a99] mb-2">
              Our Approach
            </p>
            <h2
              id="focus-heading"
              className="text-[clamp(1.625rem,2.5vw,2.125rem)] font-bold text-[#0f3a42] mb-3"
            >
              Business Focus
            </h2>
            <p className="text-[17px] text-[#3d5a60] m-0">
              Structured around clarity, relevant product selection and straightforward communication for B2B buyers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BUSINESS_FOCUS_HOME.map((pillar) => (
              <article
                key={pillar.title}
                className="bg-white border border-[#d8e6e8] border-t-[3px] border-t-[#118a99] rounded-[10px] p-6"
              >
                <h3 className="text-[17px] font-bold text-[#0f3a42] mb-2">{pillar.title}</h3>
                <p className="text-[15px] leading-relaxed text-[#3d5a60] m-0">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA Band */}
      <section className="py-16 bg-[#f4fafa]" aria-labelledby="home-contact-heading">
        <div className="max-w-[1200px] mx-auto px-5">
          <CtaBand
            title="Looking for the right ingredient?"
            description="Connect with Narmada Exim to discuss your ingredient requirements, product specifications and availability."
            onNotify={onNotify}
            showIcons={true}
          />
        </div>
      </section>
    </>
  );
}
