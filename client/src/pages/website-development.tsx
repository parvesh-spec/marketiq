import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Globe, CheckCircle, Clock, Zap, Shield, Smartphone, 
  Search, MessageCircle, BarChart3, Settings, Users, 
  ArrowRight, Star, Rocket, Target, Code
} from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { motion } from "framer-motion";
import { FloatingShapes } from "@/components/animated-background";
import { useEffect } from "react";
import { initFacebookPixel, addAdditionalPixel, trackLandingPageContact, resetSessionContactEventId } from "@/lib/facebook-pixel";
import { SEOHead } from "@/components/seo-head";
import { getPageSEO } from "@/lib/seo-config";
import { generateBreadcrumbSchema, generateProductSchema } from "@/lib/structured-data";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const WHATSAPP_NUMBER = "917056636354";
const WHATSAPP_MESSAGE = encodeURIComponent("Hi! I'm interested in the ₹15,000 website development package. Please share more details.");
const WEB_DEV_PIXEL_ID = import.meta.env.VITE_WEB_DEV_PIXEL_ID;
const PRIMARY_PIXEL_ID = "520700944254644";
const PAGE_IDENTIFIER = "website_development_landing";

const handleWhatsAppClick = () => {
  // Track Contact with session-based deduplication
  // Same event_id for all clicks on this page session = Facebook deduplicates automatically
  trackLandingPageContact(
    PAGE_IDENTIFIER, 
    'Website Development Landing Page', 
    15000, 
    'INR'
  );
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`, '_blank');
};

export default function WebsiteDevelopmentPage() {
  useEffect(() => {
    const initializePixels = async () => {
      console.log('🔄 Initializing Primary Pixel:', PRIMARY_PIXEL_ID);
      await initFacebookPixel(PRIMARY_PIXEL_ID);
      
      if (WEB_DEV_PIXEL_ID) {
        console.log('🔄 Adding Secondary (Environment) Pixel:', WEB_DEV_PIXEL_ID);
        await addAdditionalPixel(WEB_DEV_PIXEL_ID);
      }
    };
    
    initializePixels();
    
    // Cleanup: Reset session event ID when leaving this page
    return () => {
      resetSessionContactEventId();
    };
  }, []);

  const packageFeatures = [
    { icon: Globe, title: "8-10 Premium Pages", description: "Complete website with all essential pages" },
    { icon: Settings, title: "Free Domain & Hosting", description: "One year domain + hosting included" },
    { icon: Smartphone, title: "Mobile Responsive", description: "Perfect on all devices" },
    { icon: Search, title: "90%+ SEO Score", description: "Search engine optimized" },
    { icon: MessageCircle, title: "WhatsApp Integration", description: "Direct customer connect" },
    { icon: Zap, title: "Speed Optimized", description: "Fast loading website" },
    { icon: Shield, title: "SSL Security", description: "Secure HTTPS website" },
    { icon: BarChart3, title: "Complete Tracking", description: "GTM + Facebook Pixel" },
  ];

  const whyChooseUs = [
    { 
      icon: Clock, 
      title: "24 Hours Delivery", 
      description: "Get your website live within just 24 hours. No more waiting weeks for your digital presence." 
    },
    { 
      icon: Rocket, 
      title: "Conversion Focused", 
      description: "Websites designed to convert visitors into customers, not just look pretty." 
    },
    { 
      icon: Target, 
      title: "Lead Generation Ready", 
      description: "Built-in features to capture leads and grow your business from day one." 
    },
    { 
      icon: Code, 
      title: "Modern Technology", 
      description: "Using latest frameworks and best practices for performance and security." 
    },
  ];

  const perfectFor = [
    "Startups & New Businesses",
    "Local Businesses & Shops",
    "Consultants & Coaches",
    "Service Providers",
    "Freelancers & Professionals",
    "Companies Upgrading Old Sites"
  ];

  const process = [
    { step: "01", title: "Connect on WhatsApp", description: "Share your business details and requirements" },
    { step: "02", title: "Content Collection", description: "We gather your content, branding & preferences" },
    { step: "03", title: "Design & Development", description: "Our team creates your professional website" },
    { step: "04", title: "Review & Go Live", description: "Approve the design and launch within 24 hours" },
  ];

  const webDevSEO = getPageSEO("websiteDevelopment");
  const seoSchemas = [
    generateBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Services", url: "/services" },
      { name: "Website Development", url: "/services/website-development" }
    ]),
    generateProductSchema({
      name: "Professional Website Development Package",
      description: "Get a professional, conversion-focused website for just ₹15,000 with 24-hour delivery. Includes domain, hosting, SEO optimization, and complete tracking setup.",
      url: "/services/website-development",
      price: "15000"
    })
  ];

  return (
    <Layout hideWhatsAppButton={true}>
      <SEOHead seo={webDevSEO} schemas={seoSchemas} />
      <div className="bg-white overflow-hidden">
        {/* Hero Section */}
        <section className="relative py-20 md:py-28 px-4 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-black" />
          <FloatingShapes />
          
          <div className="container mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto text-center"
            >
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full text-sm font-bold mb-6 shadow-lg"
              >
                <Clock className="h-4 w-4" />
                <span>24 Hours Delivery Guarantee</span>
              </motion.div>
              
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                Professional Business Website{" "}
                <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  @ Just ₹15,000
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-8">
                Your website is your company's first impression. Get a powerful, premium website that builds trust, generates leads, and increases conversions — delivered in just 24 hours.
              </p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white text-lg px-8 py-6 rounded-xl shadow-lg shadow-green-500/30 gap-3"
                  onClick={handleWhatsAppClick}
                  data-testid="button-hero-whatsapp"
                >
                  <SiWhatsapp className="h-6 w-6" />
                  Get Started on WhatsApp
                </Button>
              </motion.div>
              
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-gray-400 mt-4 text-sm"
              >
                Free consultation • No hidden charges • Start today
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <span className="text-purple-600 font-semibold mb-2 block">WHY CHOOSE MARKETIQ</span>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Websites That Actually Perform</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Most businesses lose customers because their websites look outdated, load slowly, or fail to convert visitors. We build websites that are beautiful AND high-performing.
              </p>
            </motion.div>

            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {whyChooseUs.map((item, index) => (
                <motion.div key={index} variants={fadeInUp}>
                  <Card className="h-full border-2 border-transparent hover:border-purple-200 hover:shadow-xl transition-all duration-300" data-testid={`card-why-${index}`}>
                    <CardContent className="p-6 text-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                        <item.icon className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Package Details */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <span className="text-purple-600 font-semibold mb-2 block">COMPLETE PACKAGE</span>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Everything You Need</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                A complete professional website package with all features included
              </p>
            </motion.div>

            <div className="max-w-5xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-500 rounded-3xl blur-xl opacity-20" />
                <Card className="relative border-2 border-purple-200 shadow-2xl overflow-hidden">
                  <div className="h-2 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500" />
                  <CardContent className="p-8 md:p-12">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-8 mb-10">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                          <span className="text-sm font-semibold text-yellow-600">MOST POPULAR</span>
                        </div>
                        <h3 className="text-3xl md:text-4xl font-bold mb-2">Complete Website Package</h3>
                        <p className="text-gray-600">Everything your business needs to go online</p>
                      </div>
                      <div className="text-center lg:text-right">
                        <div className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                          ₹15,000
                        </div>
                        <p className="text-gray-500">One-time payment</p>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                      {packageFeatures.map((feature, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.05 }}
                          className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl"
                        >
                          <div className="w-10 h-10 bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <feature.icon className="h-5 w-5 text-purple-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-sm">{feature.title}</h4>
                            <p className="text-xs text-gray-500">{feature.description}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 mb-8 border border-green-200">
                      <div className="flex items-center gap-3 mb-3">
                        <CheckCircle className="h-6 w-6 text-green-600" />
                        <span className="font-bold text-green-800">Bonus: 1 Month Free Technical Support</span>
                      </div>
                      <p className="text-green-700 text-sm">
                        After delivery, we provide one month of free technical support to ensure everything runs smoothly.
                      </p>
                    </div>

                    <div className="text-center">
                      <Button 
                        size="lg" 
                        className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white text-lg px-10 py-7 rounded-xl shadow-lg shadow-green-500/30 gap-3"
                        onClick={handleWhatsAppClick}
                        data-testid="button-package-whatsapp"
                      >
                        <SiWhatsapp className="h-6 w-6" />
                        Get This Package Now
                      </Button>
                      <p className="text-gray-500 mt-3 text-sm">Click to connect instantly on WhatsApp</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Who Is This For */}
        <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <span className="text-purple-600 font-semibold mb-2 block">PERFECT FOR</span>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Who Is This For?</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Our website package is perfect for anyone looking to establish or upgrade their online presence
              </p>
            </motion.div>

            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto"
            >
              {perfectFor.map((item, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm border border-gray-100"
                >
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="font-medium text-gray-800">{item}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Our Process */}
        <section className="py-20 px-4 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900 via-blue-900 to-black" />
          <FloatingShapes />
          
          <div className="container mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <span className="text-purple-400 font-semibold mb-2 block">SIMPLE PROCESS</span>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">How It Works</h2>
              <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                From first contact to live website — all within 24 hours
              </p>
            </motion.div>

            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid md:grid-cols-4 gap-6"
            >
              {process.map((step, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="text-center relative"
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <span className="text-2xl font-bold text-white">{step.step}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-gray-400">{step.description}</p>
                  
                  {index < process.length - 1 && (
                    <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-purple-500/50 to-transparent" />
                  )}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Testimonial/Trust Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto text-center"
            >
              <div className="flex justify-center gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="h-8 w-8 text-yellow-500 fill-yellow-500" />
                ))}
              </div>
              <blockquote className="text-2xl md:text-3xl font-medium text-gray-800 mb-6 italic">
                "MarketIQ delivered our website in just 18 hours! The quality was amazing and we started getting leads from day one. Highly recommended for anyone serious about their business."
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <div className="text-left">
                  <p className="font-bold">Happy Business Owner</p>
                  <p className="text-gray-500 text-sm">Service Business</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-20 px-4 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600" />
          <motion.div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
            }}
          />
          
          <div className="container mx-auto relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Don't Let Customers Choose Your Competitor
              </h2>
              <p className="text-xl text-white/90 mb-4 max-w-3xl mx-auto">
                Take action today and get your professional website live in just 24 hours. A good website increases your trust, visibility, and customer inquiries.
              </p>
              <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto">
                MarketIQ is here to build, optimize, and support your business online journey.
              </p>
              
              <Button 
                size="lg" 
                className="bg-white text-green-600 hover:bg-gray-100 text-xl px-12 py-8 rounded-xl shadow-2xl gap-3"
                onClick={handleWhatsAppClick}
                data-testid="button-final-whatsapp"
              >
                <SiWhatsapp className="h-7 w-7" />
                Connect on WhatsApp Now
                <ArrowRight className="h-6 w-6" />
              </Button>
              
              <p className="text-white/70 mt-6 text-sm">
                Click to message us directly • Response within minutes
              </p>
            </motion.div>
          </div>
        </section>

        {/* Sticky Mobile CTA */}
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-sm border-t border-gray-200 md:hidden z-50">
          <Button 
            className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white text-lg py-6 rounded-xl shadow-lg gap-2"
            onClick={handleWhatsAppClick}
            data-testid="button-mobile-whatsapp"
          >
            <SiWhatsapp className="h-6 w-6" />
            Get Your Website @ ₹15,000
          </Button>
        </div>

        {/* Bottom padding for mobile sticky CTA */}
        <div className="h-20 md:hidden" />
      </div>
    </Layout>
  );
}
