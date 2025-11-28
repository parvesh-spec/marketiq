import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, Users, Globe, Code, Search, Zap, CheckCircle, ArrowRight, Target, BarChart3, Smartphone, Database, Bot, Mail } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { AnimatedBackground, FloatingShapes } from "@/components/animated-background";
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

export default function ServicesPage() {
  const mainServices = [
    {
      icon: TrendingUp,
      title: "Website Traffic",
      subtitle: "Google Ads & Meta Ads",
      description: "Drive qualified traffic to your website with strategically planned and optimized advertising campaigns across Google and Meta platforms.",
      features: [
        "Google Search & Display Ads",
        "Facebook & Instagram Advertising",
        "Audience Targeting & Retargeting",
        "Conversion Tracking Setup",
        "A/B Testing & Optimization",
        "Monthly Performance Reports"
      ],
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-500",
    },
    {
      icon: Users,
      title: "Lead Generation",
      subtitle: "High-Quality Business Leads",
      description: "Generate qualified leads for your business with targeted campaigns designed to attract and convert potential customers.",
      features: [
        "Lead Magnet Creation",
        "Landing Page Development",
        "Form Optimization",
        "Lead Scoring & Qualification",
        "CRM Integration",
        "Lead Nurturing Campaigns"
      ],
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-500",
    },
    {
      icon: Globe,
      title: "Website Development",
      subtitle: "Professional Web Solutions",
      description: "Get a stunning, high-performance website with admin dashboard, e-commerce capabilities, and custom features tailored to your business.",
      features: [
        "Responsive Modern Design",
        "Admin Dashboard",
        "E-commerce Integration",
        "Payment Gateway Setup",
        "SEO Optimized Structure",
        "Security & Performance"
      ],
      color: "from-orange-500 to-red-500",
      bgColor: "bg-orange-500",
    },
    {
      icon: Code,
      title: "CRM & Automation",
      subtitle: "Custom Software Solutions",
      description: "Streamline your business operations with custom CRM software, workflow automation, and integrated systems.",
      features: [
        "Custom CRM Development",
        "Workflow Automation",
        "API Integrations",
        "Data Analytics Dashboard",
        "Task Management Systems",
        "Business Process Automation"
      ],
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-green-500",
    },
    {
      icon: Search,
      title: "SEO Services",
      subtitle: "Organic Growth Strategy",
      description: "Boost your organic visibility and rank higher on search engines with comprehensive SEO strategies and implementation.",
      features: [
        "Technical SEO Audit",
        "On-Page Optimization",
        "Content Strategy",
        "Link Building",
        "Local SEO",
        "Monthly SEO Reports"
      ],
      color: "from-yellow-500 to-orange-500",
      bgColor: "bg-yellow-500",
    },
    {
      icon: Zap,
      title: "Tech Solutions",
      subtitle: "Custom Development",
      description: "End-to-end technology solutions including Telegram bots, custom APIs, integrations, and specialized software development.",
      features: [
        "Telegram Bot Development",
        "Custom API Development",
        "Third-Party Integrations",
        "Database Design",
        "Cloud Solutions",
        "Technical Consulting"
      ],
      color: "from-indigo-500 to-purple-500",
      bgColor: "bg-indigo-500",
    },
  ];

  const additionalServices = [
    { icon: Target, title: "Performance Marketing", description: "ROI-focused campaigns" },
    { icon: BarChart3, title: "Analytics & Reporting", description: "Data-driven insights" },
    { icon: Smartphone, title: "Mobile App Development", description: "iOS & Android apps" },
    { icon: Database, title: "Database Management", description: "Secure data solutions" },
    { icon: Bot, title: "AI & Chatbots", description: "Smart automation" },
    { icon: Mail, title: "Email Marketing", description: "Engaging campaigns" },
  ];

  const process = [
    { step: "01", title: "Discovery", description: "We understand your business goals and challenges" },
    { step: "02", title: "Strategy", description: "We create a customized plan for your success" },
    { step: "03", title: "Execution", description: "We implement with precision and expertise" },
    { step: "04", title: "Optimization", description: "We continuously improve for better results" },
  ];

  const servicesSEO = getPageSEO("services");
  const schemas = [
    generateBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Services", url: "/services" }
    ]),
    generateServiceSchema({
      name: "Digital Marketing Services",
      description: "Comprehensive digital marketing services including Meta Ads, Google Ads, SEO, and lead generation.",
      url: "/services",
      priceRange: "₹₹"
    })
  ];

  return (
    <Layout>
      <SEOHead seo={servicesSEO} schemas={schemas} />
      <div className="bg-white overflow-hidden">
        {/* Hero Section */}
        <section className="relative py-24 px-4 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-black" />
          <FloatingShapes />
          
          <div className="container mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto text-center"
            >
              <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm text-purple-300 rounded-full text-sm font-semibold mb-6 border border-purple-500/30">
                Our Services
              </span>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Marketing & Technology{" "}
                <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Solutions
                </span>
              </h1>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Complete range of services to help your business grow, from digital marketing to custom software development
              </p>
            </motion.div>
          </div>
        </section>

        {/* Main Services */}
        <section className="py-24 px-4 relative">
          <AnimatedBackground />
          <div className="container mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <span className="text-purple-600 font-semibold mb-2 block">CORE SERVICES</span>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">What We Offer</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Comprehensive solutions tailored to accelerate your business growth
              </p>
            </motion.div>

            <div className="space-y-24">
              {mainServices.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
                >
                  <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                    <div className={`inline-flex items-center gap-3 px-4 py-2 rounded-full bg-gradient-to-r ${service.color} bg-opacity-10 mb-6`}>
                      <service.icon className="h-5 w-5 text-white" />
                      <span className="text-white font-semibold text-sm">{service.subtitle}</span>
                    </div>
                    
                    <h3 className="text-3xl md:text-4xl font-bold mb-4">{service.title}</h3>
                    <p className="text-lg text-gray-600 mb-8">{service.description}</p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                      {service.features.map((feature, fIndex) => (
                        <motion.div
                          key={fIndex}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: fIndex * 0.1 }}
                          className="flex items-center gap-2"
                        >
                          <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </motion.div>
                      ))}
                    </div>
                    
                    <Link href="/contact" data-testid={`link-service-contact-${index}`}>
                      <Button className={`bg-gradient-to-r ${service.color} hover:opacity-90`} data-testid={`button-service-${index}`}>
                        Get Started
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                  
                  <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                    <motion.div
                      whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
                      className="relative"
                    >
                      <div className={`absolute inset-0 bg-gradient-to-r ${service.color} rounded-3xl opacity-20 blur-2xl`} />
                      <Card className="relative border-2 border-gray-100 shadow-xl overflow-hidden">
                        <div className={`h-3 bg-gradient-to-r ${service.color}`} />
                        <CardContent className="p-8">
                          <div className="flex items-center gap-4 mb-6">
                            <div className={`w-16 h-16 ${service.bgColor} rounded-2xl flex items-center justify-center`}>
                              <service.icon className="h-8 w-8 text-white" />
                            </div>
                            <div>
                              <h4 className="text-xl font-bold">{service.title}</h4>
                              <p className="text-gray-500">{service.subtitle}</p>
                            </div>
                          </div>
                          
                          <div className="space-y-4">
                            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                              <span className="text-gray-600">Starting From</span>
                              <span className="font-bold text-lg">Custom Quote</span>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                              <span className="text-gray-600">Timeline</span>
                              <span className="font-semibold">Varies by project</span>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                              <span className="text-gray-600">Support</span>
                              <span className="font-semibold text-green-600">Included</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Additional Services */}
        <section className="py-24 px-4 bg-gradient-to-b from-gray-50 to-white">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <span className="text-purple-600 font-semibold mb-2 block">MORE SERVICES</span>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">We Also Offer</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Additional services to support your complete business needs
              </p>
            </motion.div>

            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
            >
              {additionalServices.map((service, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  whileHover={{ y: -8, transition: { duration: 0.3 } }}
                >
                  <Card className="h-full text-center hover:shadow-lg transition-all border-2 border-transparent hover:border-purple-200" data-testid={`card-additional-${index}`}>
                    <CardContent className="p-6">
                      <div className="w-14 h-14 bg-gradient-to-br from-purple-100 to-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <service.icon className="h-7 w-7 text-purple-600" />
                      </div>
                      <h4 className="font-bold mb-1">{service.title}</h4>
                      <p className="text-sm text-gray-500">{service.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Our Process */}
        <section className="py-24 px-4 relative overflow-hidden">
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
              <span className="text-purple-400 font-semibold mb-2 block">OUR PROCESS</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">How We Work</h2>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                A proven methodology that delivers consistent results
              </p>
            </motion.div>

            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid md:grid-cols-4 gap-8"
            >
              {process.map((step, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="text-center relative"
                >
                  <div className="text-6xl font-bold text-white/10 mb-4">{step.step}</div>
                  <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-gray-400">{step.description}</p>
                  
                  {index < process.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-purple-500/50 to-transparent" />
                  )}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-4 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600" />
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
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Ready to Transform Your Business?
              </h2>
              <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
                Let's discuss your project and create a custom solution that fits your needs perfectly.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" data-testid="link-cta-contact">
                  <Button 
                    size="lg" 
                    className="bg-white text-purple-600 hover:bg-gray-100 text-lg px-10 py-6 rounded-xl shadow-lg"
                    data-testid="button-cta-contact"
                  >
                    Schedule a Call
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
