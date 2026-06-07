import { useI18n } from '@/lib/i18n';
import { Link } from 'wouter';
import { ArrowRight, Award, ShieldCheck, FileText, Globe as Globe2, ChevronRight } from 'lucide-react';
import { services as allServices } from '@/data/services';
import { heroImages, contentImages, imageAlt, responsiveSet } from '@/data/media';
import { ResponsiveImage } from '@/components/common/ResponsiveImage';
import { useMemo } from 'react';
import { useJsonLd } from '@/components/seo/JsonLd';

const WHATSAPP_NUMBER = '6281510551111';

function WhatsAppIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function Home() {
  const { language } = useI18n();
  const waUrl = (msg: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  const heroWaMsg = language === 'en'
    ? 'Hello PT Svee International, I would like to request a product quote.'
    : 'Halo PT Svee International, saya ingin meminta penawaran produk.';

  const homeFaqs = useMemo(() => {
    const en = [
      {
        q: 'What products does PT Svee International source for Indonesian buyers?',
        a: 'PT Svee International helps Indonesian feed mills, food processors and commodity importers source agro commodities including soybean meal, rice DDGS, rapeseed meal, yellow maize, corn grits, rice grits, groundnut kernels, sesame seeds, pulses, Indian spices, liquid glucose and fertilizers from India and other reliable origin markets.',
      },
      {
        q: 'Where does PT Svee International source agro commodities from?',
        a: 'Our primary sourcing origin is India, with associate contacts in Mumbai, Pune, Chennai and Delhi. We also coordinate sourcing from Myanmar, Vietnam, Australia, Argentina, Brazil and Canada depending on product availability and buyer requirement. Origin is confirmed case by case.',
      },
      {
        q: 'How do I request a quotation or check product availability?',
        a: 'The fastest way is to send a WhatsApp message to +62-815-1055-1111 with your required product, quantity, destination port and any specification requirements. PT Svee International will check current availability with our sourcing network and respond with an indicative price update, usually on the same business day.',
      },
      {
        q: 'What are the typical minimum order quantities (MOQ)?',
        a: 'We primarily work with full container load (FCL) and bulk shipment quantities. For containerised cargo, the minimum order is typically one 20-foot or 40-foot container (approximately 20–25 MT depending on product and packing). Larger bulk vessel quantities are also coordinated. Exact MOQ depends on the supplier and origin.',
      },
      {
        q: 'What shipment documents does PT Svee International coordinate?',
        a: 'We coordinate the standard export documents including Commercial Invoice, Packing List, Bill of Lading, Certificate of Origin, Phytosanitary Certificate, Fumigation Certificate and Certificate of Analysis (COA). Final import clearance in Indonesia depends on product classification, HS code, importer status and applicable Indonesian regulations (BPOM, quarantine, etc.).',
      },
      {
        q: 'Is PT Svee International a registered Indonesian company?',
        a: 'Yes. PT Svee International (also known as Svee Komoditi) is registered in Indonesia and based in Jakarta Utara. We have been active in agro commodity sourcing since 2001 and serve Indonesian feed mills, food processors, snack manufacturers, commodity importers and trading houses.',
      },
    ];
    const id = [
      {
        q: 'Produk apa saja yang disediakan PT Svee International untuk pembeli Indonesia?',
        a: 'PT Svee International membantu pabrik pakan, pengolah makanan, dan importir komoditas di Indonesia mengadakan komoditas agro termasuk soybean meal, rice DDGS, rapeseed meal, jagung kuning, corn grits, rice grits, kacang tanah, biji wijen, kacang-kacangan, rempah-rempah India, liquid glucose, dan pupuk dari India serta pasar asal terpercaya lainnya.',
      },
      {
        q: 'Dari negara mana PT Svee International mengadakan komoditas agro?',
        a: 'Negara asal utama kami adalah India, dengan kontak afiliasi di Mumbai, Pune, Chennai, dan Delhi. Kami juga mengoordinasikan pengadaan dari Myanmar, Vietnam, Australia, Argentina, Brasil, dan Kanada tergantung ketersediaan produk dan kebutuhan pembeli. Negara asal dikonfirmasi untuk setiap permintaan.',
      },
      {
        q: 'Bagaimana cara meminta penawaran atau memeriksa ketersediaan produk?',
        a: 'Cara tercepat adalah mengirim pesan WhatsApp ke +62-815-1055-1111 dengan produk yang dibutuhkan, kuantitas, pelabuhan tujuan, serta persyaratan spesifikasi. PT Svee International akan memeriksa ketersediaan terkini melalui jaringan pengadaan kami dan merespons dengan indikasi harga, biasanya pada hari kerja yang sama.',
      },
      {
        q: 'Berapa kuantitas pesanan minimum (MOQ) yang tipikal?',
        a: 'Kami terutama bekerja dengan kuantitas full container load (FCL) dan curah. Untuk kargo kontainer, pesanan minimum tipikal adalah satu kontainer 20 atau 40 kaki (sekitar 20–25 MT tergantung produk dan kemasan). Kuantitas vessel curah yang lebih besar juga dapat dikoordinasikan. MOQ pasti tergantung pada pemasok dan negara asal.',
      },
      {
        q: 'Dokumen pengiriman apa saja yang dikoordinasikan PT Svee International?',
        a: 'Kami mengoordinasikan dokumen ekspor standar termasuk Commercial Invoice, Packing List, Bill of Lading, Certificate of Origin, Phytosanitary Certificate, Fumigation Certificate, dan Certificate of Analysis (COA). Izin impor akhir di Indonesia tergantung pada klasifikasi produk, HS code, status importir, dan peraturan Indonesia yang berlaku (BPOM, karantina, dan lain-lain).',
      },
      {
        q: 'Apakah PT Svee International merupakan perusahaan yang terdaftar di Indonesia?',
        a: 'Ya. PT Svee International (juga dikenal sebagai Svee Komoditi) terdaftar di Indonesia dan berkedudukan di Jakarta Utara. Kami telah aktif dalam pengadaan komoditas agro sejak tahun 2001 dan melayani pabrik pakan, pengolah makanan, produsen makanan ringan, importir komoditas, dan rumah dagang di Indonesia.',
      },
    ];
    return language === 'en' ? en : id;
  }, [language]);

  const homeFaqJsonLd = useMemo(() => ({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: homeFaqs.map(faq => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  }), [homeFaqs]);

  const homeBreadcrumbJsonLd = useMemo(() => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: language === 'en' ? 'Home' : 'Beranda', item: 'https://www.sveeint.com/' },
    ],
  }), [language]);

  const homeWebsiteJsonLd = useMemo(() => ({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'PT Svee International',
    alternateName: 'Svee Komoditi',
    url: 'https://www.sveeint.com/',
    inLanguage: language === 'en' ? 'en' : 'id',
    publisher: {
      '@type': 'Organization',
      name: 'PT Svee International',
      url: 'https://www.sveeint.com/',
    },
  }), [language]);

  useJsonLd('ld-home-faq', homeFaqJsonLd);
  useJsonLd('ld-home-breadcrumb', homeBreadcrumbJsonLd);
  useJsonLd('ld-home-website', homeWebsiteJsonLd);

  const productCategories = [
    {
      img: '/images/categories/animal-feed.jpg',
      label: language === 'en' ? 'Animal Feed Ingredients' : 'Bahan Baku Pakan Ternak',
      desc: language === 'en' ? 'SBM · Rice DDGS · Rapeseed Meal · Yellow Maize' : 'SBM · Rice DDGS · Rapeseed Meal · Jagung',
      href: '/products/animal-feed-ingredients',
      badge: language === 'en' ? 'Priority' : 'Prioritas',
    },
    {
      img: '/images/categories/grains.jpg',
      label: language === 'en' ? 'Grains & Corn Products' : 'Produk Jagung & Biji-bijian',
      desc: language === 'en' ? 'Maize Grits · Corn Flour · Wheat · Barley' : 'Maize Grits · Corn Flour · Gandum · Barley',
      href: '/products/grains-corn-products',
    },
    {
      img: '/images/categories/oilseeds.jpg',
      label: language === 'en' ? 'Oilseeds & Kernels' : 'Biji Minyak & Kernel',
      desc: language === 'en' ? 'Groundnut HPS · Sesame Seeds · Soybeans' : 'Kacang Tanah HPS · Wijen · Kedelai',
      href: '/products/oilseeds-kernels',
    },
    {
      img: contentImages.product3,
      label: language === 'en' ? 'Pulses & Beans' : 'Kacang-kacangan & Polong',
      desc: language === 'en' ? 'Chickpeas · Green Moong · Red Lentils · Pigeon Peas' : 'Chickpeas · Kacang Hijau · Lentil Merah',
      href: '/products/pulses-beans',
    },
    {
      img: '/images/categories/spices.jpg',
      label: language === 'en' ? 'Spices from India' : 'Rempah-rempah dari India',
      desc: language === 'en' ? 'Red Chilli · Turmeric · Cumin · Coriander' : 'Cabai Merah · Kunyit · Jintan · Ketumbar',
      href: '/products/spices',
    },
    {
      img: '/images/categories/food-ingredients.jpg',
      label: language === 'en' ? 'Food Ingredients' : 'Bahan Pangan',
      desc: language === 'en' ? 'Liquid Glucose · Corn Flour · Rice Flour' : 'Liquid Glucose · Corn Flour · Tepung Beras',
      href: '/products/food-ingredients-sweeteners',
    },
  ];

  const trustItems = [
    {
      icon: Award,
      title: language === 'en' ? 'Since 2001' : 'Sejak 2001',
      sub: language === 'en' ? 'Jakarta · 25 years' : 'Jakarta · 25 tahun',
    },
    {
      icon: Globe2,
      title: language === 'en' ? 'India ↔ Indonesia' : 'India ↔ Indonesia',
      sub: language === 'en' ? 'Direct sourcing focus' : 'Fokus pengadaan langsung',
    },
    {
      icon: FileText,
      title: language === 'en' ? '10 Categories' : '10 Kategori',
      sub: language === 'en' ? '50+ commodities sourced' : '50+ komoditas tersedia',
    },
    {
      icon: ShieldCheck,
      title: language === 'en' ? 'COA & Documentation' : 'COA & Dokumentasi',
      sub: language === 'en' ? 'BL · Phyto · Fumigation · COO' : 'BL · Fitosanitasi · Fumigasi · COO',
    },
  ];

  return (
    <div className="w-full overflow-x-hidden">

      {/* ── 1 · HERO — cinematic full-bleed ── */}
      <section className="relative h-[88vh] min-h-[640px] max-h-[820px] overflow-hidden">
        <ResponsiveImage
          src={heroImages.main}
          {...responsiveSet(heroImages.main)}
          alt={imageAlt(heroImages.main, 'Agro commodity sourcing from India to Indonesia')}
          loading="eager"
          // @ts-expect-error fetchpriority is a valid HTML attribute
          fetchpriority="high"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Restrained gradient — image-forward */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F2E63]/90 via-[#1A4A9E]/55 to-[#1A4A9E]/15" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F2E63]/70 via-transparent to-transparent" />

        <div className="absolute inset-0 flex items-end">
          <div className="site-container pb-14 md:pb-20 w-full">
            <div className="max-w-3xl animate-fade-in space-y-7">
              <div className="inline-flex items-center gap-2.5 border border-white/30 rounded-full px-4 py-1.5 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E85E00]" />
                <span className="text-[10px] md:text-xs font-semibold text-white/85 uppercase tracking-[0.18em]">
                  {language === 'en'
                    ? 'Est. 2001 · Jakarta, Indonesia'
                    : 'Didirikan 2001 · Jakarta, Indonesia'}
                </span>
              </div>

              <h1
                className="font-display text-white leading-[1.02] tracking-tight text-[2.75rem] sm:text-6xl md:text-7xl lg:text-[5.5rem] drop-shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
                data-testid="heading-hero-title"
              >
                {language === 'en' ? (
                  <>The Bridge for<br /><span className="italic font-normal">India–Indonesia</span><br />Commodity Trade.</>
                ) : (
                  <>Jembatan Perdagangan<br /><span className="italic font-normal">India–Indonesia</span><br />untuk Komoditas Agro.</>
                )}
              </h1>

              <p className="text-base md:text-lg text-white/85 max-w-xl leading-relaxed">
                {language === 'en'
                  ? 'A Jakarta-based commodity sourcing partner connecting Indonesian feed mills, food processors and importers with vetted suppliers across India.'
                  : 'Mitra pengadaan komoditas berbasis Jakarta yang menghubungkan pabrik pakan, pengolah makanan, dan importir Indonesia dengan pemasok terpercaya di India.'}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a href={waUrl(heroWaMsg)} target="_blank" rel="noopener noreferrer" data-testid="button-whatsapp-hero">
                  <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#E85E00] hover:bg-[#CC5200] text-white text-base font-semibold rounded-xl transition-all shadow-[0_8px_32px_rgba(232,94,0,0.45)] hover:-translate-y-0.5">
                    <WhatsAppIcon className="h-5 w-5" />
                    {language === 'en' ? 'Request a Quote' : 'Minta Penawaran'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </a>
                <Link href="/products">
                  <button
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/35 text-white text-base font-semibold rounded-xl transition-all hover:-translate-y-0.5"
                    data-testid="button-animal-feed"
                  >
                    {language === 'en' ? 'Explore Products' : 'Lihat Produk'}
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2 · TRUST BAR ── */}
      <section className="bg-white border-b border-[#ede8e0]">
        <div className="site-container py-8 md:py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-7">
            {trustItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="flex items-start gap-3.5">
                  <div className="h-10 w-10 rounded-lg bg-[#1A4A9E]/8 text-[#1A4A9E] flex items-center justify-center flex-shrink-0">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-[#1A4A9E] text-sm leading-tight mb-0.5">{item.title}</div>
                    <div className="text-[#6b7280] text-xs leading-relaxed">{item.sub}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 3 · PRODUCT CATEGORIES ── */}
      <section className="py-20 md:py-28 bg-[#f9f6f1]">
        <div className="site-container">
          <div className="flex items-end justify-between mb-12 md:mb-14 flex-wrap gap-6">
            <div className="max-w-xl">
              <p className="eyebrow mb-4 flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-[#E85E00]" />
                {language === 'en' ? 'Product Portfolio' : 'Portofolio Produk'}
              </p>
              <h2 className="text-4xl md:text-6xl font-display text-[#1A4A9E] tracking-tight leading-[1.02]" data-testid="heading-categories">
                {language === 'en' ? 'What We Source' : 'Yang Kami Sediakan'}
              </h2>
            </div>
            <Link href="/products">
              <button className="inline-flex items-center gap-2 text-sm font-semibold text-[#1A4A9E] hover:text-[#E85E00] transition-colors border-b border-[#1A4A9E] hover:border-[#E85E00] pb-1">
                {language === 'en' ? 'View Full Catalog' : 'Lihat Katalog Lengkap'}
                <ArrowRight className="h-4 w-4" />
              </button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {productCategories.map((cat, i) => (
              <Link key={i} href={cat.href}>
                <article
                  className="group cursor-pointer"
                  data-testid={`category-card-${i}`}
                >
                  <div className="relative overflow-hidden aspect-[4/5] mb-5 bg-[#ede8e0]">
                    <ResponsiveImage
                      src={cat.img}
                      {...responsiveSet(cat.img)}
                      alt={imageAlt(cat.img, cat.label)}
                      className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                    />
                    {cat.badge && (
                      <div className="absolute top-4 left-4">
                        <span className="bg-[#E85E00] text-white text-[10px] font-bold px-3 py-1.5 rounded-sm uppercase tracking-[0.15em] shadow-md">
                          {cat.badge}
                        </span>
                      </div>
                    )}
                    {/* Bottom-edge orange accent line on hover */}
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E85E00] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-display text-[#1A4A9E] leading-tight mb-2 group-hover:text-[#E85E00] transition-colors">
                      {cat.label}
                    </h3>
                    <p className="text-sm text-[#6b7280] leading-relaxed mb-3">{cat.desc}</p>
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A4A9E] uppercase tracking-wider">
                      {language === 'en' ? 'View category' : 'Lihat kategori'}
                      <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4 · ABOUT SVEE ── editorial story */}
      <section className="py-20 md:py-28 bg-white">
        <div className="site-container">
          <div className="grid lg:grid-cols-[5fr_6fr] gap-12 lg:gap-20 items-center">
            <div className="relative">
              <div className="relative overflow-hidden aspect-[4/5] shadow-2xl">
                <ResponsiveImage
                  src={contentImages.about}
                  {...responsiveSet(contentImages.about)}
                  alt={imageAlt(contentImages.about, 'PT Svee International — Jakarta head office')}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F2E63]/70 via-transparent to-transparent" />
                <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between gap-4">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-white/70 font-semibold mb-1.5">
                      {language === 'en' ? 'Established' : 'Didirikan'}
                    </div>
                    <div className="text-5xl md:text-6xl font-display text-white leading-none">2001</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] uppercase tracking-[0.2em] text-white/70 font-semibold mb-1.5">
                      {language === 'en' ? 'Head Office' : 'Kantor Pusat'}
                    </div>
                    <div className="text-sm text-white font-semibold">Jakarta, ID</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-7">
              <p className="eyebrow flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-[#E85E00]" />
                {language === 'en' ? 'About PT Svee International' : 'Tentang PT Svee International'}
              </p>
              <h2 className="text-4xl md:text-6xl font-display text-[#1A4A9E] tracking-tight leading-[1.02]">
                {language === 'en' ? (
                  <>A quarter‑century of <span className="italic font-normal text-[#E85E00]">trust</span> in commodity sourcing.</>
                ) : (
                  <>Seperempat abad <span className="italic font-normal text-[#E85E00]">kepercayaan</span> dalam pengadaan komoditas.</>
                )}
              </h2>
              <p className="text-base md:text-lg text-[#4a5568] leading-relaxed">
                {language === 'en'
                  ? 'Since 2001, PT Svee International has helped Indonesian feed mills, food processors, snack manufacturers and commodity importers source agricultural raw materials from India — coordinating supplier vetting, specification matching, and full shipment documentation through every container we move.'
                  : 'Sejak tahun 2001, PT Svee International telah membantu pabrik pakan, pengolah makanan, produsen makanan ringan, dan importir komoditas Indonesia mengadakan bahan baku pertanian dari India — mengoordinasikan verifikasi pemasok, kesesuaian spesifikasi, dan dokumentasi pengiriman lengkap pada setiap kontainer.'}
              </p>

              <div className="grid grid-cols-3 gap-6 py-7 border-y border-[#ede8e0]">
                {[
                  { val: '25', lbl: language === 'en' ? 'Years Active' : 'Tahun Aktif' },
                  { val: '50+', lbl: language === 'en' ? 'Products' : 'Produk' },
                  { val: '10', lbl: language === 'en' ? 'Categories' : 'Kategori' },
                ].map((s) => (
                  <div key={s.lbl}>
                    <div className="text-3xl md:text-4xl font-display text-[#1A4A9E] leading-none mb-2">{s.val}</div>
                    <div className="text-[10px] uppercase tracking-[0.15em] text-[#6b7280] font-semibold">{s.lbl}</div>
                  </div>
                ))}
              </div>

              <Link href="/about">
                <button className="inline-flex items-center gap-2 text-sm font-semibold text-[#1A4A9E] hover:text-[#E85E00] transition-colors border-b border-[#1A4A9E] hover:border-[#E85E00] pb-1">
                  {language === 'en' ? 'Read Our Story' : 'Baca Cerita Kami'}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5 · SERVICES — compact editorial list ── */}
      <section className="py-20 md:py-28 bg-[#f9f6f1]">
        <div className="site-container">
          <div className="max-w-2xl mb-14">
            <p className="eyebrow mb-4 flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-[#E85E00]" />
              {language === 'en' ? 'Capabilities' : 'Kapabilitas'}
            </p>
            <h2 className="text-4xl md:text-6xl font-display text-[#1A4A9E] tracking-tight leading-[1.02]" data-testid="heading-services">
              {language === 'en' ? 'End‑to‑end sourcing support.' : 'Dukungan pengadaan menyeluruh.'}
            </h2>
          </div>

          <div className="border-t border-[#1A4A9E]/15">
            {allServices.slice(0, 5).map((service, idx) => (
              <div
                key={service.id}
                className="group grid grid-cols-[auto_1fr_auto] md:grid-cols-[80px_1fr_auto] gap-4 md:gap-8 items-start py-7 md:py-9 border-b border-[#1A4A9E]/15 transition-colors"
                data-testid={`card-service-${service.id}`}
              >
                <div className="text-2xl md:text-3xl font-display text-[#1A4A9E]/30 tabular-nums leading-none pt-1">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <div>
                  <h3 className="font-display text-2xl md:text-3xl text-[#1A4A9E] leading-tight mb-2 group-hover:text-[#E85E00] transition-colors">
                    {service.title[language]}
                  </h3>
                  <p className="text-sm md:text-base text-[#6b7280] leading-relaxed max-w-2xl">
                    {service.description[language]}
                  </p>
                </div>
                <Link href="/services">
                  <button
                    className="hidden md:inline-flex items-center justify-center h-10 w-10 rounded-full border border-[#1A4A9E]/30 text-[#1A4A9E] hover:bg-[#1A4A9E] hover:text-white hover:border-[#1A4A9E] transition-all"
                    aria-label={language === 'en' ? 'See services' : 'Lihat layanan'}
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <Link href="/services">
              <button className="inline-flex items-center gap-2 text-sm font-semibold text-[#1A4A9E] hover:text-[#E85E00] transition-colors border-b border-[#1A4A9E] hover:border-[#E85E00] pb-1">
                {language === 'en' ? 'See All Services' : 'Lihat Semua Layanan'}
                <ArrowRight className="h-4 w-4" />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── 6 · CTA ── */}
      <section className="relative py-20 md:py-28 bg-[#0F2E63] overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: 'repeating-linear-gradient(45deg, white 0, white 1px, transparent 0, transparent 50%)', backgroundSize: '20px 20px' }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-0.5 bg-[#E85E00]" />
        <div className="relative site-container text-center max-w-3xl mx-auto">
          <p className="eyebrow text-white/60 mb-5 flex items-center justify-center gap-2">
            <span className="h-1 w-1 rounded-full bg-[#E85E00]" />
            {language === 'en' ? 'Start a Conversation' : 'Mulai Diskusi'}
          </p>
          <h2 className="text-4xl md:text-6xl font-display text-white tracking-tight leading-[1.02] mb-6">
            {language === 'en' ? (
              <>Tell us what you need to source.</>
            ) : (
              <>Beritahu kebutuhan pengadaan Anda.</>
            )}
          </h2>
          <p className="text-base md:text-lg text-white/65 leading-relaxed mb-10 max-w-xl mx-auto">
            {language === 'en'
              ? 'Send us your product, quantity and destination via WhatsApp — we typically respond the same business day.'
              : 'Kirimkan produk, kuantitas, dan tujuan Anda via WhatsApp — kami biasanya merespons pada hari kerja yang sama.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={waUrl(heroWaMsg)} target="_blank" rel="noopener noreferrer">
              <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#E85E00] hover:bg-[#CC5200] text-white text-base font-semibold rounded-xl transition-all shadow-[0_8px_32px_rgba(232,94,0,0.45)] hover:-translate-y-0.5">
                <WhatsAppIcon className="h-5 w-5" />
                {language === 'en' ? 'WhatsApp Enquiry' : 'Pertanyaan via WhatsApp'}
              </button>
            </a>
            <Link href="/contact">
              <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 border border-white/25 hover:border-white/50 text-white/85 hover:text-white text-base font-semibold rounded-xl transition-all">
                {language === 'en' ? 'Contact Us' : 'Hubungi Kami'}
                <ChevronRight className="h-4 w-4" />
              </button>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
