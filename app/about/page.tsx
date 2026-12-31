import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import FAQSection from "@/components/sections/FAQSection";
import { realscoutUrls } from "@/lib/site-config";
import FAQSchema from "@/components/schemas/FAQSchema";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import RelatedPages from "@/components/navigation/RelatedPages";
import Link from "next/link";
import { getRelatedPages } from "@/lib/related-pages";
import { getFAQsForPage } from "@/lib/faq-library";
import Image from "next/image";
import PageHero from "@/components/media/PageHero";
import { pageImageMetadata, getSiteImage } from "@/lib/images";
import SectionMedia from "@/components/media/SectionMedia";
import { 
  Phone, 
  Mail, 
  Award, 
  Users, 
  Home, 
  TrendingUp, 
  CheckCircle, 
  MapPin,
  Shield,
  Star,
  Clock,
  ArrowRight,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Dr. Jan Duffy | Providence Las Vegas Real Estate | BHHS Nevada Properties",
  description:
    "Meet Dr. Jan Duffy, the leading Providence Las Vegas real estate expert. Berkshire Hathaway HomeServices Nevada Properties. Specializing in all 27 Providence neighborhoods since 2008. Providence HOA, new construction, and neighborhood market expertise. Call (702) 744-2993.",
  alternates: { canonical: "https://www.providencelasvegas.com/about" },
  keywords: [
    "Dr. Jan Duffy",
    "Providence Las Vegas realtor",
    "Berkshire Hathaway HomeServices agent",
    "BHHS Nevada Properties",
    "Providence Las Vegas real estate agent",
    "Providence Las Vegas homes",
  ],
  ...pageImageMetadata("hero-about"),
};

// Person Schema for Dr. Jan Duffy
const personSchema = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "Providence Real Estate",
  jobTitle: "REALTOR®",
  description:
    "Licensed real estate agent with Berkshire Hathaway HomeServices Nevada Properties, specializing in all 27 Providence Las Vegas neighborhoods since 2008.",
  telephone: "+17027442993",
  email: "DrDuffy@ProvidenceLasVegas.com",
  url: "https://www.providencelasvegas.com/about",
  worksFor: {
    "@type": "RealEstateAgent",
    name: "Berkshire Hathaway HomeServices Nevada Properties",
    address: {
      "@type": "PostalAddress",
      streetAddress: "7181 N Hualapai Way #135",
      addressLocality: "Las Vegas",
      addressRegion: "NV",
      postalCode: "89166",
    },
  },
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "Real Estate License",
    credentialNumber: "S.0197614.LLC",
  },
  knowsAbout: [
    "Providence Las Vegas real estate",
    "Providence master-planned community",
    "Providence HOA resale certificates",
    "Providence neighborhood comparisons",
    "Oxford Commons",
    "Saratoga Highlands",
    "All 27 Providence neighborhoods",
  ],
};

const specializations = [
  {
    title: "Providence Residential Sales",
    description: "Single-family homes, condos, and townhomes across all 27 Providence neighborhoods",
  },
  {
    title: "Premium Providence Homes",
    description: "Oxford Commons, Saratoga Highlands, Auburn & Bradford, and premier Providence communities",
  },
  {
    title: "Providence New Construction",
    description: "Free buyer representation on new construction in Providence Las Vegas",
  },
  {
    title: "Providence Investment Properties",
    description: "Rental properties and portfolio building in Providence",
  },
  {
    title: "55+ and Downsizing",
    description: "Providence single-story and low-maintenance options; nearby Sun City Aliante",
  },
  {
    title: "California to Providence",
    description: "Helping CA families transition to Providence's value and Nevada tax advantages",
  },
];

const areasServed = [
  "Providence Las Vegas",
  "Oxford Commons",
  "Saratoga Highlands",
  "Auburn & Bradford",
  "All 27 Providence neighborhoods",
  "North Las Vegas (89166)",
];

export default function AboutPage() {
  const aboutFAQs = getFAQsForPage("about");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <FAQSchema faqs={aboutFAQs} />
      <Navbar />
      <main className="pb-16">
        <PageHero
          imageKey="hero-about"
          badge={
            <div className="inline-block bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
              Berkshire Hathaway HomeServices Nevada Properties
            </div>
          }
          title="Your Providence Las Vegas Real Estate Agent"
          subtitle="Dr. Jan Duffy specializes in all 27 Providence neighborhoods since 2008—HOA resale certificates, new construction, and neighborhood-specific market guidance. License S.0197614.LLC."
        />
        <div className="container mx-auto px-4 pt-12">

          {/* Agent Profile */}
          <section className="mb-16">
            <div className="grid md:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
              <div>
                <SectionMedia
                  imageKey="section-why-choose"
                  heading="Dr. Jan Duffy"
                />
                <p className="text-lg text-blue-600 mb-6">
                  REALTOR® | License S.0197614.LLC
                </p>

                <div className="prose prose-lg text-slate-700 mb-8 space-y-4">
                  <p>
                    When you choose to work with <strong>Berkshire Hathaway HomeServices</strong>,
                    you're choosing a legacy of trust, integrity, and excellence. I'm proud to
                    represent this iconic brand in Providence Las Vegas real estate, bringing 
                    world-class resources and hyperlocal expertise to every client I serve.
                  </p>
                  <p>
                    Since 2008, I've closed $127 million in transactions and
                    helped hundreds of families find their perfect home across all 27 Providence
                    neighborhoods. My expertise spans Providence HOA resale certificates, Design
                    Review, new construction in Providence Las Vegas, investment real estate,
                    single-story and downsizing options, and California-to-Providence relocations.
                  </p>
                  <p>
                    What sets <strong>Berkshire Hathaway HomeServices Nevada Properties</strong>{" "}
                    apart? We're backed by Warren Buffett's Berkshire Hathaway Inc.—a name synonymous
                    with financial strength and ethical standards. When you're making the biggest
                    financial decision of your life, that trust matters. You deserve an agent who 
                    puts your interests first, provides honest advice, and has the resources to 
                    deliver exceptional results.
                  </p>
                  <p>
                    I believe in treating every client like family. Whether you're a first-time 
                    buyer navigating the process for the first time, a luxury home seeker requiring 
                    discretion, or an investor building a rental portfolio, I provide the same 
                    level of dedication, expertise, and personalized attention. Real estate is 
                    more than a transaction—it's about helping people find their place in the world.
                  </p>
                </div>

                {/* Contact Info */}
                <div className="bg-slate-50 rounded-lg p-6 mb-8">
                  <h3 className="font-bold text-slate-900 mb-4">Contact Dr. Jan Duffy</h3>
                  <div className="space-y-3">
                    <a
                      href="tel:+17027442993"
                      className="flex items-center text-slate-700 hover:text-blue-600"
                    >
                      <Phone className="h-5 w-5 mr-3 text-blue-600" />
                      <span className="font-semibold">(702) 744-2993</span>
                    </a>
                    <a
                      href="mailto:DrDuffy@ProvidenceLasVegas.com"
                      className="flex items-center text-slate-700 hover:text-blue-600"
                    >
                      <Mail className="h-5 w-5 mr-3 text-blue-600" />
                      DrDuffy@ProvidenceLasVegas.com
                    </a>
                    <div className="flex items-start text-slate-700">
                      <MapPin className="h-5 w-5 mr-3 text-blue-600 mt-0.5" />
                      <address className="not-italic">
                        7181 N Hualapai Way #135<br />
                        Las Vegas, NV 89166
                      </address>
                    </div>
                    <div className="flex items-center text-slate-700">
                      <Clock className="h-5 w-5 mr-3 text-blue-600" />
                      Daily 8:00 AM-8:00 PM
                    </div>
                  </div>
                </div>

                {/* Quote */}
                <blockquote className="border-l-4 border-blue-600 pl-6 italic text-slate-700">
                  "My job isn't just to show you houses—it's to make sure you don't overpay, that
                  you understand what you're buying, and that you're protected through every step of
                  the transaction. I treat every client like family and won't stop until we achieve 
                  your real estate goals."
                  <cite className="block mt-2 text-slate-900 font-semibold not-italic">
                    — Dr. Jan Duffy, BHHS Nevada Properties
                  </cite>
                </blockquote>
              </div>

              {/* Stats & Credentials */}
              <div className="space-y-6">
                {/* Agent Headshot */}
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-slate-200 shadow-md">
                  <Image
                    src={getSiteImage("hero-about").src}
                    alt={getSiteImage("hero-about").alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover"
                    priority
                    unoptimized={getSiteImage("hero-about").unoptimized}
                  />
                </div>
                <div className="text-center mt-4">
                  <p className="text-slate-600 font-semibold">Providence Real Estate</p>
                  <p className="text-sm text-slate-500">7181 N Hualapai Way #135, Las Vegas, NV 89166</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-blue-50 rounded-lg p-6 text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-1">Since 2008</div>
                    <div className="text-sm text-slate-600">Serving Providence Las Vegas</div>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-6 text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-1">$127M+</div>
                    <div className="text-sm text-slate-600">Volume Closed</div>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-6 text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-1">500+</div>
                    <div className="text-sm text-slate-600">Transactions</div>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-6 text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-1">4.9★</div>
                    <div className="text-sm text-slate-600">Realtor.com (51 reviews, December 2026)</div>
                  </div>
                </div>

                {/* Quick Services */}
                <div className="bg-white border border-slate-200 rounded-lg p-6">
                  <h3 className="font-bold text-slate-900 mb-4">Quick Links</h3>
                  <div className="space-y-2">
                    <Link href="/buyers" className="flex items-center text-slate-700 hover:text-blue-600">
                      <ArrowRight className="h-4 w-4 mr-2 text-blue-600" />
                      Home Buying Guide
                    </Link>
                    <Link href="/sellers" className="flex items-center text-slate-700 hover:text-blue-600">
                      <ArrowRight className="h-4 w-4 mr-2 text-blue-600" />
                      Selling Your Home
                    </Link>
                    <Link href="/home-valuation" className="flex items-center text-slate-700 hover:text-blue-600">
                      <ArrowRight className="h-4 w-4 mr-2 text-blue-600" />
                      Free Home Valuation
                    </Link>
                    <a href={realscoutUrls.searchAbout} target="_blank" rel="noopener noreferrer" className="flex items-center text-slate-700 hover:text-blue-600">
                      <ArrowRight className="h-4 w-4 mr-2 text-blue-600" />
                      Browse Listings
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Specializations Section */}
          <section className="mb-16 bg-slate-50 rounded-2xl p-8 md:p-12 max-w-6xl mx-auto">
            <SectionMedia
              imageKey="section-specialization"
              heading="Areas of Specialization"
            />
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Dr. Jan Duffy brings specialized expertise across multiple real estate categories. 
              Whether you're a first-time buyer, luxury home seeker, investor, or retiree looking 
              for the perfect 55+ community, you'll receive tailored guidance for your specific needs.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {specializations.map((spec) => (
                <div key={spec.title} className="bg-white rounded-lg p-6 border border-slate-200">
                  <h3 className="font-bold text-slate-900 mb-2 flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                    {spec.title}
                  </h3>
                  <p className="text-slate-600 text-sm">{spec.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Why BHHS Section */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-6xl mx-auto">
            <SectionMedia
              imageKey="section-bhhs-advantage"
              heading="Why Berkshire Hathaway HomeServices?"
              invert
            />
            <p className="text-slate-300 text-center max-w-3xl mx-auto mb-8">
              Berkshire Hathaway HomeServices is the only real estate brand backed by Warren 
              Buffett's Berkshire Hathaway Inc. This means unmatched financial stability, 
              ethical standards, and a commitment to client service that defines every transaction.
            </p>
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div className="text-center">
                <div className="bg-blue-600 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Award className="h-8 w-8" />
                </div>
                <h3 className="font-bold text-xl mb-2">Trusted Brand</h3>
                <p className="text-slate-300 text-sm">
                  The only real estate brand backed by Warren Buffett's Berkshire Hathaway Inc.—a 
                  name synonymous with trust and integrity worldwide.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-600 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-8 w-8" />
                </div>
                <h3 className="font-bold text-xl mb-2">Global Network</h3>
                <p className="text-slate-300 text-sm">
                  50,000+ agents worldwide for seamless referrals and relocations. Whether you're 
                  moving from California or anywhere else, our network has you covered.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-600 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Shield className="h-8 w-8" />
                </div>
                <h3 className="font-bold text-xl mb-2">Ethical Standards</h3>
                <p className="text-slate-300 text-sm">
                  Rigorous ethical guidelines ensure your interests always come first. No pressure, 
                  no games—just honest advice and expert representation.
                </p>
              </div>
            </div>
            <div className="text-center">
              <Link
                href="/why-berkshire-hathaway"
                className="inline-block bg-white text-slate-900 px-8 py-3 rounded-md font-semibold hover:bg-slate-100 transition-colors"
              >
                Learn More About BHHS
              </Link>
            </div>
          </section>

          {/* Areas Served */}
          <section className="mb-16 max-w-6xl mx-auto">
            <SectionMedia
              imageKey="section-services"
              heading="Areas Served by BHHS Nevada Properties"
            />
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Dr. Jan Duffy serves all 27 Providence neighborhoods with specialized knowledge of each 
              community&apos;s unique characteristics, price points, and lifestyle offerings. From 
              Oxford Commons and Saratoga Highlands to Auburn & Bradford and beyond, 
              she provides expert Providence HOA and market guidance for buying or selling.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {areasServed.map((area) => (
                <div key={area} className="bg-slate-50 rounded-lg p-4 text-center hover:bg-blue-50 transition-colors">
                  <Home className="h-5 w-5 mx-auto mb-2 text-blue-600" />
                  <span className="text-slate-700 font-medium">{area}</span>
                </div>
              ))}
            </div>
            <div className="text-center mt-6">
              <Link
                href="/providence"
                className="text-blue-600 font-semibold hover:text-blue-700 inline-flex items-center"
              >
                Explore All 27 Providence Neighborhoods <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </div>
          </section>

          {/* Client Testimonials */}
          <section className="mb-16 max-w-5xl mx-auto">
            <SectionMedia
              imageKey="section-reviews"
              heading="What Clients Say About Dr. Jan Duffy"
            />
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              With a 4.9★ rating from 51 Realtor.com reviews (December 2026) and hundreds of satisfied clients, Dr. Jan has built a 
              reputation for excellence, integrity, and personalized service.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <div className="flex items-center mb-3">
                  <Star className="h-5 w-5 text-yellow-400" />
                  <Star className="h-5 w-5 text-yellow-400" />
                  <Star className="h-5 w-5 text-yellow-400" />
                  <Star className="h-5 w-5 text-yellow-400" />
                  <Star className="h-5 w-5 text-yellow-400" />
                </div>
                <p className="text-slate-600 italic mb-3">
                  "Dr. Jan made our California to Providence relocation seamless. She understood 
                  exactly what we were looking for and found us the perfect home in Oxford Commons. 
                  Her knowledge of the Providence market is exceptional."
                </p>
                <p className="text-slate-900 font-semibold">— Michael & Sarah T., Oxford Commons, Providence</p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <div className="flex items-center mb-3">
                  <Star className="h-5 w-5 text-yellow-400" />
                  <Star className="h-5 w-5 text-yellow-400" />
                  <Star className="h-5 w-5 text-yellow-400" />
                  <Star className="h-5 w-5 text-yellow-400" />
                  <Star className="h-5 w-5 text-yellow-400" />
                </div>
                <p className="text-slate-600 italic mb-3">
                  "As first-time home buyers, we were nervous about the process. Dr. Jan walked 
                  us through every step, explained everything clearly, and helped us get a great 
                  deal. Highly recommend!"
                </p>
                <p className="text-slate-900 font-semibold">— Jennifer & David K., Saratoga Highlands, Providence</p>
              </div>
            </div>
          </section>

          <RelatedPages
            title="You May Also Be Interested In"
            pages={getRelatedPages("about")}
          />

          {/* FAQ Section */}
          <FAQSection
            faqs={aboutFAQs}
            title="Frequently Asked Questions About Dr. Jan Duffy"
            subtitle="Common questions about working with your Providence Las Vegas real estate agent"
          />

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <SectionMedia
              imageKey="section-cta"
              heading="Ready to Get Started?"
              invert
            />
            <p className="text-xl text-blue-100 mb-8">
              Questions about buying or selling in Providence Las Vegas? Call or text Dr. Jan Duffy today 
              for a free consultation. Whether you&apos;re ready to start your search or just exploring 
              options, she&apos;s here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+17027442993"
                className="inline-flex items-center justify-center bg-white text-blue-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-50 transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call (702) 744-2993
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-blue-500 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-400 transition-colors"
              >
                Schedule Consultation
              </Link>
            </div>
            <p className="mt-4 text-blue-200 text-sm">
              Berkshire Hathaway HomeServices Nevada Properties
            </p>
          </section>
        </div>

        {/* Last Updated */}
        <div className="text-center text-sm text-slate-500 mt-8">
          Last Updated: September 2026
        </div>
      </main>
      <Footer />
    </>
  );
}
