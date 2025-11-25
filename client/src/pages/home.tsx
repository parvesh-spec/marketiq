import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, TrendingUp, Users, Globe, Code, Search, Zap, CheckCircle, Star, ChevronRight } from "lucide-react";
import { Link } from "wouter";
import { Layout } from "@/components/layout";
import { motion } from "framer-motion";
import { AnimatedBackground, FloatingShapes, GridBackground } from "@/components/animated-background";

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

export default function HomePage() {
  const services = [
    {
      icon: TrendingUp,
      title: "Website Traffic",
      description: "Drive qualified traffic to your website through strategic Google Ads & Meta Ads campaigns",
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-500/10",
    },
    {
      icon: Users,
      title: "Lead Generation",
      description: "Generate high-quality leads with targeted advertising campaigns that convert",
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-500/10",
    },
    {
      icon: Globe,
      title: "Website Development",
      description: "Professional websites with admin dashboards, e-commerce, and custom solutions",
      color: "from-orange-500 to-red-500",
      bgColor: "bg-orange-500/10",
    },
    {
      icon: Code,
      title: "CRM & Automation",
      description: "Custom CRM software and automation solutions to streamline your business",
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-green-500/10",
    },
    {
      icon: Search,
      title: "SEO Services",
      description: "Boost your organic visibility with expert search engine optimization",
      color: "from-yellow-500 to-orange-500",
      bgColor: "bg-yellow-500/10",
    },
    {
      icon: Zap,
      title: "Tech Solutions",
      description: "End-to-end technology solutions including bots, APIs, and integrations",
      color: "from-indigo-500 to-purple-500",
      bgColor: "bg-indigo-500/10",
    },
  ];

  const stats = [
    { value: "500+", label: "Projects Delivered" },
    { value: "150+", label: "Happy Clients" },
    { value: "10M+", label: "Leads Generated" },
    { value: "98%", label: "Client Satisfaction" },
  ];

  const testimonials = [
    {
      name: "Rahul Sharma",
      role: "CEO, TechStartup",
      content: "MarketIQ transformed our digital presence. Our website traffic increased by 300% in just 3 months!",
      rating: 5,
    },
    {
      name: "Priya Patel",
      role: "Founder, E-commerce Brand",
      content: "The lead generation campaigns were incredibly effective. We saw a 5x ROI on our ad spend.",
      rating: 5,
    },
    {
      name: "Amit Kumar",
      role: "Director, Financial Services",
      content: "Professional team with deep expertise. The custom CRM they built has streamlined our entire operation.",
      rating: 5,
    },
  ];

  return (
    <Layout>
      <div className="bg-white overflow-hidden">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center py-20 px-4">
          <AnimatedBackground />
          <FloatingShapes />
          <GridBackground />
          
          <div className="container mx-auto relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-block mb-6"
              >
                <span className="px-4 py-2 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 rounded-full text-sm font-semibold border border-purple-200">
                  Marketing + Technology Partner
                </span>
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-5xl md:text-7xl font-bold leading-tight mb-6"
              >
                We Help Businesses{" "}
                <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 bg-clip-text text-transparent">
                  Grow & Scale
                </span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto"
              >
                From driving traffic and generating leads to building websites and custom software — 
                we're your complete marketing and technology partner.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <Link href="/contact">
                  <Button 
                    size="lg" 
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-lg px-8 py-6 rounded-xl shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/30 transition-all"
                    data-testid="button-hero-consultation"
                  >
                    Get Free Consultation
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/services">
                  <Button 
                    size="lg" 
                    variant="outline"
                    className="text-lg px-8 py-6 rounded-xl border-2 border-gray-300 hover:border-purple-500 hover:text-purple-600 transition-all"
                    data-testid="button-hero-services"
                  >
                    Explore Services
                    <ChevronRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>
          
          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center pt-2">
              <motion.div
                className="w-1.5 h-3 bg-gray-400 rounded-full"
                animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </div>
          </motion.div>
        </section>

        {/* Stats Section */}
        <section className="py-16 px-4 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600">
          <div className="container mx-auto">
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-2 md:grid-cols-4 gap-8"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="text-center"
                >
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</div>
                  <div className="text-white/80">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Services Section */}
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
              <span className="text-purple-600 font-semibold mb-2 block">WHAT WE DO</span>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Complete marketing and technology solutions to accelerate your business growth
              </p>
            </motion.div>

            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  whileHover={{ y: -8, transition: { duration: 0.3 } }}
                >
                  <Card className="h-full border-2 border-transparent hover:border-purple-200 transition-all duration-300 shadow-lg hover:shadow-xl bg-white/80 backdrop-blur-sm" data-testid={`card-service-${index}`}>
                    <CardContent className="p-8">
                      <div className={`w-14 h-14 ${service.bgColor} rounded-2xl flex items-center justify-center mb-6`}>
                        <service.icon className={`h-7 w-7 bg-gradient-to-r ${service.color} bg-clip-text`} style={{ color: 'transparent', background: `linear-gradient(to right, var(--tw-gradient-stops))`, WebkitBackgroundClip: 'text' }} />
                        <service.icon className={`h-7 w-7`} style={{ color: service.color.includes('blue') ? '#3b82f6' : service.color.includes('purple') ? '#8b5cf6' : service.color.includes('orange') ? '#f97316' : service.color.includes('green') ? '#22c55e' : service.color.includes('yellow') ? '#eab308' : '#6366f1' }} />
                      </div>
                      <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                      <p className="text-gray-600 mb-4">{service.description}</p>
                      <Link href="/services">
                        <span className="text-purple-600 font-semibold inline-flex items-center hover:text-purple-700 cursor-pointer">
                          Learn More <ArrowRight className="ml-1 h-4 w-4" />
                        </span>
                      </Link>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center mt-12"
            >
              <Link href="/services">
                <Button size="lg" variant="outline" className="border-2 border-purple-500 text-purple-600 hover:bg-purple-50" data-testid="button-view-all-services">
                  View All Services
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-24 px-4 bg-gradient-to-b from-gray-50 to-white">
          <div className="container mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="text-purple-600 font-semibold mb-2 block">WHY CHOOSE US</span>
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  Your Growth Partner in Marketing & Technology
                </h2>
                <p className="text-xl text-gray-600 mb-8">
                  We combine cutting-edge marketing strategies with modern technology solutions 
                  to help businesses achieve their full potential.
                </p>
                
                <div className="space-y-4">
                  {[
                    "Data-driven marketing strategies for maximum ROI",
                    "Expert team with years of industry experience",
                    "Custom technology solutions tailored to your needs",
                    "Transparent reporting and communication",
                    "End-to-end support from strategy to execution"
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="h-4 w-4 text-white" />
                      </div>
                      <span className="text-gray-700">{item}</span>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="mt-8"
                >
                  <Link href="/contact">
                    <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700" data-testid="button-talk-to-us">
                      Talk to Us
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="relative">
                  {/* Decorative elements */}
                  <div className="absolute -top-4 -left-4 w-72 h-72 bg-purple-200 rounded-3xl opacity-50" />
                  <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-blue-200 rounded-3xl opacity-50" />
                  
                  <div className="relative bg-white p-8 rounded-3xl shadow-2xl border border-gray-100">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl">
                        <div className="text-3xl font-bold text-purple-600 mb-1">10+</div>
                        <div className="text-sm text-gray-600">Years Experience</div>
                      </div>
                      <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl">
                        <div className="text-3xl font-bold text-blue-600 mb-1">50+</div>
                        <div className="text-sm text-gray-600">Team Members</div>
                      </div>
                      <div className="text-center p-6 bg-gradient-to-br from-cyan-50 to-green-50 rounded-2xl">
                        <div className="text-3xl font-bold text-cyan-600 mb-1">24/7</div>
                        <div className="text-sm text-gray-600">Support</div>
                      </div>
                      <div className="text-center p-6 bg-gradient-to-br from-green-50 to-yellow-50 rounded-2xl">
                        <div className="text-3xl font-bold text-green-600 mb-1">100%</div>
                        <div className="text-sm text-gray-600">Commitment</div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 px-4 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-purple-900 via-blue-900 to-black" />
          <FloatingShapes />
          
          <div className="container mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <span className="text-purple-400 font-semibold mb-2 block">TESTIMONIALS</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">What Our Clients Say</h2>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Don't just take our word for it - hear from some of our satisfied clients
              </p>
            </motion.div>

            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid md:grid-cols-3 gap-8"
            >
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  whileHover={{ y: -8, transition: { duration: 0.3 } }}
                >
                  <Card className="h-full bg-white/10 backdrop-blur-md border-white/20" data-testid={`card-testimonial-${index}`}>
                    <CardContent className="p-8">
                      <div className="flex gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                        ))}
                      </div>
                      <p className="text-white/90 mb-6 text-lg">{testimonial.content}</p>
                      <div>
                        <div className="font-bold text-white">{testimonial.name}</div>
                        <div className="text-gray-400">{testimonial.role}</div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-4 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600" />
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0.3 }}
            animate={{ 
              backgroundPosition: ["0% 0%", "100% 100%"],
            }}
            transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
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
                Ready to Grow Your Business?
              </h2>
              <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
                Let's discuss how we can help you achieve your goals with our marketing and technology solutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <Button 
                    size="lg" 
                    className="bg-white text-purple-600 hover:bg-gray-100 text-lg px-10 py-6 rounded-xl shadow-lg"
                    data-testid="button-cta-consultation"
                  >
                    Get Free Consultation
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
