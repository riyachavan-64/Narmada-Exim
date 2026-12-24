import { APPLICATION_AREAS } from '../data/catalogue';
import { SafeImage } from '../components/SafeImage';
import { RiverDivider } from '../components/RiverDivider';

interface ApplicationsPageProps {
  onNavigate: (hash: string) => void;
}

export function ApplicationsPage({ onNavigate }: ApplicationsPageProps) {
  function handleNav(e: React.MouseEvent<HTMLAnchorElement>, hash: string) {
    e.preventDefault();
    onNavigate(hash);
  }

  return (
    <>
      <section className="relative bg-[#0f3a42] text-white py-12 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-5 pb-4">
          <p className="font-heading text-[13px] font-bold tracking-[0.04em] text-[#e27a3f] mb-2">
            Formulation Areas
          </p>
          <h1 className="text-[clamp(1.75rem,3vw,2.375rem)] font-bold text-white mb-3">
            Ingredient Applications
          </h1>
          <p className="text-[#e6f2f4] max-w-[680px] text-[17px] m-0">
            Potential application areas across Narmada Exim&apos;s ingredient portfolio, organized by industry sector and functional role.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <RiverDivider fill="#f4fafa" variant="banner" />
        </div>
      </section>

      <section className="py-16 bg-[#f4fafa]">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="bg-[#e6f4f6] border border-[#bbe0e5] rounded-[10px] p-5 text-[15px] text-[#0f3a42] mb-8">
            <strong className="font-semibold">Application Note:</strong> The areas outlined below represent potential applications for ingredients in our portfolio. Final suitability depends on individual ingredient specifications, formulation requirements and applicable regulatory standards.
          </div>

          <div className="flex flex-col gap-6">
            {APPLICATION_AREAS.map((area) => (
              <article
                key={area.number}
                className="bg-white border border-[#d8e6e8] rounded-[14px] p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center"
              >
                <div className={area.reverse ? 'md:order-2' : ''}>
                  <p className="font-heading text-[13px] font-bold tracking-[0.04em] text-[#118a99] mb-1.5">
                    Application Area {area.number}
                  </p>
                  <h2 className="text-[clamp(1.5rem,2.4vw,2rem)] font-bold text-[#0f3a42] mb-3">
                    {area.title}
                  </h2>
                  <p className="text-[16px] leading-relaxed text-[#3d5a60] mb-4">
                    {area.description}
                  </p>
                  <ul className="list-disc pl-5 mb-5 text-[#3d5a60] space-y-1 text-[15px]">
                    {area.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {area.categories.map((cat) => (
                      <a
                        key={cat.id}
                        href={`#/products?category=${cat.id}`}
                        onClick={(e) => handleNav(e, `#/products?category=${cat.id}`)}
                        className="inline-flex items-center justify-center font-heading text-[14px] font-semibold min-h-[40px] px-4 rounded-[6px] bg-white border border-[#b9d1d5] text-[#0f3a42] hover:bg-[#f4fafa] hover:border-[#118a99] whitespace-nowrap transition-colors"
                      >
                        {cat.label}
                      </a>
                    ))}
                  </div>
                </div>

                <div
                  className={`rounded-[12px] overflow-hidden border border-[#d8e6e8] aspect-[4/3] bg-[#f4fafa] ${
                    area.reverse ? 'md:order-1' : ''
                  }`}
                >
                  <SafeImage
                    src={area.image}
                    alt={area.imageAlt}
                    width={640}
                    height={480}
                    className="w-full h-full object-cover"
                    fallbackLabel={area.title}
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
