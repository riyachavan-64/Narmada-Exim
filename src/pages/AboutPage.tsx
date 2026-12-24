import { BRAND_IMAGES, BUSINESS_FOCUS_ABOUT } from '../data/catalogue';
import { SafeImage } from '../components/SafeImage';
import { RiverDivider } from '../components/RiverDivider';
import { CtaBand } from '../components/CtaBand';

interface AboutPageProps {
  onNavigate: (hash: string) => void;
  onNotify: (message: string) => void;
}

export function AboutPage({ onNavigate, onNotify }: AboutPageProps) {
  function handleNav(e: React.MouseEvent<HTMLAnchorElement>, hash: string) {
    e.preventDefault();
    onNavigate(hash);
  }

  return (
    <>
      <section className="relative bg-[#0f3a42] text-white py-12 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-5 pb-4">
          <p className="font-heading text-[13px] font-bold tracking-[0.04em] text-[#e27a3f] mb-2">
            Corporate Overview
          </p>
          <h1 className="text-[clamp(1.75rem,3vw,2.375rem)] font-bold text-white mb-3">
            About Narmada Exim
          </h1>
          <p className="text-[#e6f2f4] max-w-[680px] text-[17px] m-0">
            Supplying food, dairy, sports nutrition, nutraceutical and functional ingredients for modern manufacturing and formulation.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <RiverDivider fill="#ffffff" variant="banner" />
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-[1200px] mx-auto px-5 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div>
            <p className="font-heading text-[13px] font-bold tracking-[0.04em] text-[#118a99] mb-2">
              Who We Are
            </p>
            <h2 className="text-[clamp(1.625rem,2.5vw,2.125rem)] font-bold text-[#0f3a42] mb-4">
              Focused on Ingredient Supply
            </h2>
            <p className="text-[16px] leading-[1.7] text-[#3d5a60] mb-4">
              Narmada Exim is focused on supplying a diverse range of ingredients for the food, beverage, dairy, sports nutrition and nutraceutical industries.
            </p>
            <p className="text-[16px] leading-[1.7] text-[#3d5a60] mb-6">
              Our portfolio includes amino acids, whey proteins, dairy ingredients, plant proteins, cocoa powders, hydrocolloids and functional ingredients, catering to a wide variety of food and nutritional formulation requirements.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#/products"
                onClick={(e) => handleNav(e, '#/products')}
                className="inline-flex items-center justify-center font-heading text-[15px] font-semibold min-h-[44px] px-5.5 rounded-[6px] bg-[#b3561f] hover:bg-[#994718] text-white whitespace-nowrap shrink-0 transition-colors"
              >
                Explore Our Products
              </a>
              <a
                href="#/contact"
                onClick={(e) => handleNav(e, '#/contact')}
                className="inline-flex items-center justify-center font-heading text-[15px] font-semibold min-h-[44px] px-5.5 rounded-[6px] bg-white border border-[#b9d1d5] text-[#0f3a42] hover:bg-[#f4fafa] hover:border-[#118a99] whitespace-nowrap shrink-0 transition-colors"
              >
                Contact Us
              </a>
            </div>
          </div>

          <div className="rounded-[14px] overflow-hidden border border-[#d8e6e8] aspect-[4/3] bg-[#f4fafa]">
            <SafeImage
              src={BRAND_IMAGES.aboutIngredients}
              alt="Assorted dairy, plant protein, cocoa and amino acid ingredient samples in porcelain dishes"
              loading="eager"
              width={640}
              height={480}
              className="w-full h-full object-cover"
              fallbackLabel="Narmada Exim Ingredient Supply"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f4fafa]">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="max-w-[700px] mb-10">
            <p className="font-heading text-[13px] font-bold tracking-[0.04em] text-[#118a99] mb-2">
              How We Work
            </p>
            <h2 className="text-[clamp(1.625rem,2.5vw,2.125rem)] font-bold text-[#0f3a42] mb-3">
              Business Focus &amp; Customer Approach
            </h2>
            <p className="text-[17px] text-[#3d5a60] m-0">
              We work with manufacturers, procurement teams, distributors and nutrition brands to match ingredient grades with formulation goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BUSINESS_FOCUS_ABOUT.map((pillar) => (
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

      <section className="py-16 bg-white">
        <div className="max-w-[1200px] mx-auto px-5">
          <CtaBand
            title="Discuss Your Ingredient Requirements"
            description="Reach out directly to our team to request product details or discuss suitability for your formulations."
            onNotify={onNotify}
            showIcons={false}
          />
        </div>
      </section>
    </>
  );
}
