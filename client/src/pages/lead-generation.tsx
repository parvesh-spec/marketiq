import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Users, CheckCircle, Clock, Zap, Shield, TrendingUp, 
  Target, BarChart3, MessageCircle, Phone, FileText,
  ArrowRight, Star, Rocket, Globe, BadgeCheck, Megaphone
} from "lucide-react";
import { SiWhatsapp, SiTelegram, SiGoogleads, SiMeta } from "react-icons/si";
import { motion } from "framer-motion";
import { FloatingShapes } from "@/components/animated-background";
import { useEffect } from "react";
import { initFacebookPixel, addAdditionalPixel, trackLandingPageContact, resetSessionContactEventId } from "@/lib/facebook-pixel";
import { SEOHead } from "@/components/seo-head";
import { getPageSEO } from "@/lib/seo-config";
import { generateBreadcrumbSchema, generateServiceSchema } from "@/lib/structured-data";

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
const WHATSAPP_MESSAGE = encodeURIComponent("Hi! I'm interested in Lead Generation services for my business. Please share more details.");
const WEB_DEV_PIXEL_ID = import.meta.env.VITE_WEB_DEV_PIXEL_ID;
const PRIMARY_PIXEL_ID = "520700944254644";
const PAGE_IDENTIFIER = "lead_generation_landing";

const handleWhatsAppClick = () => {
  // Track Contact with session-based deduplication
  // Same event_id for all clicks on this page session = Facebook deduplicates automatically
  trackLandingPageContact(
    PAGE_IDENTIFIER, 
    'Lead Generation Landing Page', 
    25000, 
    'INR'
  );
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`, '_blank');
};

export default function LeadGenerationPage() {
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

  const services = [
    { 
      icon: SiMeta, 
      title: "Meta Ads (Facebook & Instagram)", 
      description: "Targeted campaigns on Facebook & Instagram to reach your ideal audience in financial markets" 
    },
    { 
      icon: SiGoogleads, 
      title: "Google Ads with G2 Verification", 
      description: "Fully compliant Google Ads with G2 verification for financial services & stock market ads" 
    },
    { 
      icon: SiTelegram, 
      title: "Telegram Channel Leads", 
      description: "Drive high-quality leads directly to your Telegram channel for financial tips & signals" 
    },
    { 
      icon: SiWhatsapp, 
      title: "WhatsApp Lead Generation", 
      description: "Direct WhatsApp leads for personal consultation and high-ticket conversions" 
    },
  ];

  const packageFeatures = [
    { icon: Target, title: "End-to-End Campaign Management", description: "From strategy to execution" },
    { icon: BadgeCheck, title: "G2 Verification Included", description: "Google Ads compliance for finance" },
    { icon: BarChart3, title: "Advanced Targeting", description: "Reach high-intent investors" },
    { icon: Shield, title: "Compliant Ad Creatives", description: "Policy-safe content" },
    { icon: TrendingUp, title: "Daily Optimization", description: "Continuous performance improvement" },
    { icon: FileText, title: "Custom Form Integration", description: "Lead capture your way" },
    { icon: Megaphone, title: "Multi-Platform Campaigns", description: "Meta + Google combined" },
    { icon: Users, title: "Dedicated Account Manager", description: "Personal support" },
  ];

  const leadDestinations = [
    { 
      icon: SiTelegram, 
      title: "Telegram Channel", 
      description: "Build your community with subscribers interested in stock market tips, signals & analysis",
      color: "from-blue-500 to-cyan-500"
    },
    { 
      icon: SiWhatsapp, 
      title: "WhatsApp", 
      description: "Direct leads to WhatsApp for personal consultations and high-value client conversions",
      color: "from-green-500 to-emerald-500"
    },
    { 
      icon: FileText, 
      title: "Custom Form", 
      description: "Capture leads via custom forms with all details you need for follow-up",
      color: "from-purple-500 to-pink-500"
    },
  ];

  const financialCategories = [
    "Stock Market Advisory",
    "Trading Signals & Tips",
    "Investment Consultation",
    "Financial Planning",
    "Mutual Funds & SIP",
    "Crypto & Forex Trading",
    "Insurance Services",
    "Loan & Credit Services"
  ];

  const process = [
    { step: "01", title: "Strategy Call", description: "Understand your business & target audience" },
    { step: "02", title: "Account Setup", description: "G2 verification & ad account configuration" },
    { step: "03", title: "Campaign Launch", description: "Create & launch optimized campaigns" },
    { step: "04", title: "Daily Optimization", description: "Monitor, optimize & scale for best ROI" },
  ];

  const leadGenSEO = getPageSEO("leadGeneration");
  const seoSchemas = [
    generateBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Services", url: "/services" },
      { name: "Lead Generation", url: "/services/lead-generation" }
    ]),
    generateServiceSchema({
      name: "Lead Generation Services for Financial Services",
      description: "End-to-end lead generation for stock market, trading, and financial services. G2 verified Google Ads, Meta Ads campaigns.",
      url: "/services/lead-generation",
      priceRange: "₹₹₹"
    })
  ];

  return (
    <Layout hideWhatsAppButton={true}>
      <SEOHead seo={leadGenSEO} schemas={seoSchemas} />
      <div className="bg-white overflow-hidden">
        {/* Hero Section */}
        <section className="relative py-20 md:py-28 px-4 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-green-900 via-emerald-900 to-black" />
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
                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-full text-sm font-bold mb-6 shadow-lg"
              >
                <BadgeCheck className="h-4 w-4" />
                <span>G2 Verified for Financial Ads</span>
              </motion.div>
              
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                End-to-End Lead Generation{" "}
                <span className="bg-gradient-to-r from-green-400 via-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                  for Financial Services
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-8">
                Get high-quality leads for Stock Market, Trading, Investment & Financial services through Meta Ads & Google Ads. Complete campaign management with G2 verification included.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                  <SiMeta className="h-5 w-5 text-blue-400" />
                  <span className="text-white text-sm">Meta Ads</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                  <SiGoogleads className="h-5 w-5 text-yellow-400" />
                  <span className="text-white text-sm">Google Ads</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                  <BadgeCheck className="h-5 w-5 text-green-400" />
                  <span className="text-white text-sm">G2 Verified</span>
                </div>
              </div>
              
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
                Free strategy call • No hidden charges • Start generating leads today
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Our Services */}
        <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <span className="text-green-600 font-semibold mb-2 block">WHAT WE OFFER</span>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Complete Lead Generation Solutions</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                We handle everything from ad account setup to daily optimization. You focus on closing leads, we focus on generating them.
              </p>
            </motion.div>

            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {services.map((service, index) => (
                <motion.div key={index} variants={fadeInUp}>
                  <Card className="h-full border-2 border-transparent hover:border-green-200 hover:shadow-xl transition-all duration-300" data-testid={`card-service-${index}`}>
                    <CardContent className="p-6 text-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                        <service.icon className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="text-lg font-bold mb-2">{service.title}</h3>
                      <p className="text-gray-600 text-sm">{service.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Lead Destinations */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <span className="text-green-600 font-semibold mb-2 block">LEAD DESTINATIONS</span>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Where Do You Want Your Leads?</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Choose where you want to receive leads — we handle the complete funnel
              </p>
            </motion.div>

            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
            >
              {leadDestinations.map((dest, index) => (
                <motion.div key={index} variants={fadeInUp}>
                  <Card className="h-full border-2 border-gray-100 hover:shadow-2xl transition-all duration-300 overflow-hidden" data-testid={`card-destination-${index}`}>
                    <div className={`h-2 bg-gradient-to-r ${dest.color}`} />
                    <CardContent className="p-8 text-center">
                      <div className={`w-20 h-20 bg-gradient-to-br ${dest.color} rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                        <dest.icon className="h-10 w-10 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold mb-3">{dest.title}</h3>
                      <p className="text-gray-600">{dest.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Package Features */}
        <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <span className="text-green-600 font-semibold mb-2 block">WHAT'S INCLUDED</span>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Everything You Need</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Complete end-to-end lead generation service with all features included
              </p>
            </motion.div>

            <div className="max-w-5xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 rounded-3xl blur-xl opacity-20" />
                <Card className="relative border-2 border-green-200 shadow-2xl overflow-hidden">
                  <div className="h-2 bg-gradient-to-r from-green-500 via-emerald-500 to-cyan-500" />
                  <CardContent className="p-8 md:p-12">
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
                          <div className="w-10 h-10 bg-gradient-to-br from-green-100 to-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <feature.icon className="h-5 w-5 text-green-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-sm">{feature.title}</h4>
                            <p className="text-xs text-gray-500">{feature.description}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    <div className="text-center">
                      <Button 
                        size="lg" 
                        className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white text-lg px-10 py-7 rounded-xl shadow-lg shadow-green-500/30 gap-3"
                        onClick={handleWhatsAppClick}
                        data-testid="button-package-whatsapp"
                      >
                        <SiWhatsapp className="h-6 w-6" />
                        Discuss Your Campaign
                      </Button>
                      <p className="text-gray-500 mt-3 text-sm">Custom pricing based on your requirements</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Financial Categories */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <span className="text-green-600 font-semibold mb-2 block">SPECIALIZATION</span>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Financial Categories We Serve</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Expertise in running compliant ads for all financial service categories
              </p>
            </motion.div>

            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
            >
              {financialCategories.map((category, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all"
                >
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="font-medium text-gray-800 text-sm">{category}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Our Process */}
        <section className="py-20 px-4 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-green-900 via-emerald-900 to-black" />
          <FloatingShapes />
          
          <div className="container mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <span className="text-green-400 font-semibold mb-2 block">OUR PROCESS</span>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">How We Work</h2>
              <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                Streamlined process to get your campaigns live and generating leads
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
                  <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <span className="text-2xl font-bold text-white">{step.step}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-gray-400">{step.description}</p>
                  
                  {index < process.length - 1 && (
                    <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-green-500/50 to-transparent" />
                  )}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Testimonial */}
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
                "MarketIQ helped us get 500+ qualified leads for our stock market advisory in just 30 days. Their G2 verification expertise made running Google Ads possible for our financial services."
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
                <div className="text-left">
                  <p className="font-bold">Stock Market Advisor</p>
                  <p className="text-gray-500 text-sm">Financial Services</p>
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
                Ready to Generate High-Quality Leads?
              </h2>
              <p className="text-xl text-white/90 mb-4 max-w-3xl mx-auto">
                Stop struggling with ad account issues and compliance problems. Let us handle everything while you focus on converting leads into clients.
              </p>
              <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto">
                G2 Verified • Meta Ads Expert • End-to-End Campaign Management
              </p>
              
              <Button 
                size="lg" 
                className="bg-white text-green-600 hover:bg-gray-100 text-xl px-12 py-8 rounded-xl shadow-2xl gap-3"
                onClick={handleWhatsAppClick}
                data-testid="button-final-whatsapp"
              >
                <SiWhatsapp className="h-7 w-7" />
                Start Your Campaign Today
                <ArrowRight className="h-6 w-6" />
              </Button>
              
              <p className="text-white/70 mt-6 text-sm">
                Free strategy consultation • Response within minutes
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
            Get High-Quality Leads Now
          </Button>
        </div>

        {/* Bottom padding for mobile sticky CTA */}
        <div className="h-20 md:hidden" />
      </div>
    </Layout>
  );
}
