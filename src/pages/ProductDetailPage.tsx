import { ArrowRight } from 'lucide-react';
import {
  getCategoryById,
  getProductById,
  getProductsByCategory,
} from '../data/catalogue';
import { SafeImage } from '../components/SafeImage';
import { RiverDivider } from '../components/RiverDivider';
import { ContactActions } from '../components/ContactActions';

interface ProductDetailPageProps {
  productId: string;
  onNavigate: (hash: string) => void;
  onNotify: (message: string) => void;
}

export function ProductDetailPage({
  productId,
  onNavigate,
  onNotify,
}: ProductDetailPageProps) {
  const product = getProductById(productId);
  const category = product ? getCategoryById(product.categoryId) : undefined;
  const relatedProducts = product
    ? getProductsByCategory(product.categoryId)
        .filter((p) => p.id !== product.id)
        .slice(0, 3)
    : [];

  function handleNav(e: React.MouseEvent<HTMLAnchorElement>, hash: string) {
    e.preventDefault();
    onNavigate(hash);
  }

  if (!product || !category) {
    return (
      <section className="py-20 bg-[#f4fafa]">
        <div className="max-w-[1200px] mx-auto px-5 text-center">
          <h1 className="text-[28px] font-bold text-[#0f3a42] mb-3">
            Product Not Found
          </h1>
          <p className="text-[#3d5a60] mb-6">
            The ingredient you are looking for could not be found in our catalogue.
          </p>
          <a
            href="#/products"
            onClick={(e) => handleNav(e, '#/products')}
            className="inline-flex items-center justify-center font-heading text-[15px] font-semibold min-h-[44px] px-5.5 rounded-[6px] bg-[#b3561f] hover:bg-[#994718] text-white whitespace-nowrap transition-colors"
          >
            Back to Product Catalogue
          </a>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="relative bg-[#0f3a42] text-white py-12 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-5 pb-4">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[14px] text-[#b6d0d4] mb-3"
          >
            <a
              href="#/products"
              onClick={(e) => handleNav(e, '#/products')}
              className="text-[#e6f2f4] underline underline-offset-3 hover:text-[#e27a3f] transition-colors"
            >
              Products
            </a>
            <span aria-hidden="true">/</span>
            <a
              href={`#/products?category=${category.id}`}
              onClick={(e) => handleNav(e, `#/products?category=${category.id}`)}
              className="text-[#e6f2f4] underline underline-offset-3 hover:text-[#e27a3f] transition-colors"
            >
              {category.name}
            </a>
            <span aria-hidden="true">/</span>
            <span>{product.name}</span>
          </nav>

          <h1 className="text-[clamp(1.75rem,3vw,2.375rem)] font-bold text-white m-0">
            {product.name}
          </h1>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <RiverDivider fill="#f4fafa" variant="banner" />
        </div>
      </section>

      <section className="py-12 md:py-16 bg-[#f4fafa]">
        <div className="max-w-[1200px] mx-auto px-5">
          {/* Main Detail Card */}
          <div className="bg-white border border-[#d8e6e8] rounded-[14px] p-6 md:p-8 shadow-[0_1px_3px_rgba(15,58,66,0.06)]">
            <div className="grid grid-cols-1 md:grid-cols-[380px_1fr] gap-8 items-start">
              <div className="rounded-[10px] overflow-hidden border border-[#d8e6e8] aspect-square w-full max-w-[380px] mx-auto md:mx-0 bg-[#f4fafa]">
                <SafeImage
                  src={product.image}
                  alt={product.imageAlt}
                  loading="eager"
                  width={412}
                  height={412}
                  className="w-full h-full object-cover"
                  fallbackLabel={product.name}
                />
              </div>

              <div className="flex flex-col">
                <p className="font-heading text-[13px] font-bold tracking-[0.04em] text-[#118a99] mb-2">
                  {category.name}
                </p>
                <h2 className="text-[clamp(1.5rem,2.4vw,2rem)] font-bold text-[#0f3a42] mb-3">
                  {product.name}
                </h2>
                <p className="text-[16px] leading-relaxed text-[#3d5a60] mb-6">
                  {product.description}
                </p>

                {product.variants && (
                  <div className="mb-5 pb-4 border-b border-[#d8e6e8]">
                    <h3 className="font-heading text-[13px] font-bold tracking-[0.03em] text-[#118a99] mb-1">
                      Available Grades / Variants
                    </h3>
                    <p className="text-[15px] font-medium text-[#0f3a42] m-0">
                      {product.variants}
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
                  <div>
                    <h3 className="font-heading text-[13px] font-bold tracking-[0.03em] text-[#118a99] mb-2">
                      General Industry Applications
                    </h3>
                    <p className="text-[14.5px] text-[#0f3a42] m-0 leading-relaxed">
                      {product.applications.join(' · ')}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-heading text-[13px] font-bold tracking-[0.03em] text-[#118a99] mb-2">
                      Product Characteristics
                    </h3>
                    <p className="text-[14.5px] text-[#0f3a42] m-0 leading-relaxed">
                      {product.characteristics.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="mt-auto pt-5 border-t border-dashed border-[#d8e6e8] flex flex-col gap-3">
                  <p className="text-[13.5px] text-[#567379] m-0">
                    Contact Narmada Exim directly for product specifications, grade details and availability.
                  </p>
                  <ContactActions
                    productName={product.name}
                    onNotify={onNotify}
                    showIcons={true}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Related Ingredients in Category */}
          {relatedProducts.length > 0 && (
            <div className="mt-14">
              <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
                <div>
                  <p className="font-heading text-[13px] font-bold tracking-[0.04em] text-[#118a99] mb-1">
                    Explore More
                  </p>
                  <h2 className="text-[22px] font-bold text-[#0f3a42] m-0">
                    Related Ingredients in {category.name}
                  </h2>
                </div>
                <a
                  href={`#/products?category=${category.id}`}
                  onClick={(e) => handleNav(e, `#/products?category=${category.id}`)}
                  className="inline-flex items-center gap-1.5 font-heading text-[14.5px] font-semibold text-[#118a99] hover:text-[#b3561f] whitespace-nowrap transition-colors"
                >
                  <span>View all in category</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {relatedProducts.map((item) => (
                  <article
                    key={item.id}
                    className="group bg-white border border-[#d8e6e8] rounded-[10px] p-5 flex flex-col justify-between gap-3 hover:border-[#118a99] hover:shadow-[0_6px_20px_rgba(15,58,66,0.08)] transition-all"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="w-[68px] h-[68px] aspect-square rounded-[8px] overflow-hidden shrink-0 border border-[#d8e6e8] bg-[#f4fafa]">
                        <SafeImage
                          src={item.image}
                          alt={item.imageAlt}
                          width={68}
                          height={68}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.04]"
                          fallbackLabel={item.name}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-heading text-[16.5px] font-bold text-[#0f3a42] mb-1.5">
                          {item.name}
                        </h3>
                        <p className="text-[14px] text-[#3d5a60] m-0 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <a
                      href={`#/products/${item.id}`}
                      onClick={(e) => handleNav(e, `#/products/${item.id}`)}
                      className="inline-flex items-center gap-1.5 font-heading text-[14px] font-semibold text-[#118a99] group-hover:text-[#b3561f] whitespace-nowrap transition-colors"
                    >
                      <span>View details</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
