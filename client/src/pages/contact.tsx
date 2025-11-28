import { Layout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MessageSquare, MapPin, Send, TrendingUp, Users, Globe, Code, Search, Zap, ArrowRight, Building2, Clock } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { AnimatedBackground, FloatingShapes } from "@/components/animated-background";
import { SEOHead } from "@/components/seo-head";
import { getPageSEO } from "@/lib/seo-config";
import { generateBreadcrumbSchema } from "@/lib/structured-data";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const services = [
    { icon: TrendingUp, title: "Website Traffic", description: "Google & Meta Ads campaigns", color: "bg-blue-500" },
    { icon: Users, title: "Lead Generation", description: "Targeted lead acquisition", color: "bg-purple-500" },
    { icon: Globe, title: "Website Development", description: "Professional web solutions", color: "bg-orange-500" },
    { icon: Code, title: "CRM & Automation", description: "Custom software solutions", color: "bg-green-500" },
    { icon: Search, title: "SEO Services", description: "Organic growth strategy", color: "bg-yellow-500" },
    { icon: Zap, title: "Tech Solutions", description: "Bots, APIs & integrations", color: "bg-indigo-500" },
  ];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      service: formData.get('service') as string,
      message: formData.get('message') as string,
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        body: JSON.stringify(data),
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include'
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('Contact form error:', errorData);
        throw new Error(errorData.error || 'Failed to send message');
      }

      const result = await response.json();
      console.log('Contact form success:', result);

      toast({
        title: "Message sent!",
        description: "We'll get back to you within 24 hours.",
      });

      form.reset();
    } catch (error) {
      console.error('Contact form catch error:', error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactSEO = getPageSEO("contact");
  const schemas = [
    generateBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Contact", url: "/contact" }
    ])
  ];

  return (
    <Layout>
      <SEOHead seo={contactSEO} schemas={schemas} />
      <div className="bg-white overflow-hidden">
        {/* Hero Section */}
        <section className="relative py-20 px-4 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-black" />
          <FloatingShapes />
          
          <div className="container mx-auto max-w-6xl relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm text-purple-300 rounded-full text-sm font-semibold mb-6 border border-purple-500/30">
                Get In Touch
              </span>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Let's Work{" "}
                <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Together
                </span>
              </h1>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Ready to grow your business? Let's discuss how our marketing and technology solutions can help you achieve your goals.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-16 px-4 bg-gradient-to-b from-gray-50 to-white">
          <div className="container mx-auto max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-10"
            >
              <h2 className="text-3xl font-bold mb-4">Our Services</h2>
              <p className="text-gray-600">Select the service you're interested in</p>
            </motion.div>
            
            <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Link href="/services" data-testid={`link-service-${index}`}>
                    <Card className="h-full text-center hover:shadow-lg transition-all cursor-pointer border-2 border-transparent hover:border-purple-200 group">
                      <CardContent className="p-4">
                        <div className={`w-12 h-12 ${service.color} rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                          <service.icon className="h-6 w-6 text-white" />
                        </div>
                        <h3 className="font-bold text-sm mb-1">{service.title}</h3>
                        <p className="text-xs text-gray-500">{service.description}</p>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 px-4 relative">
          <AnimatedBackground />
          <div className="container mx-auto max-w-6xl relative z-10">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl font-bold mb-8">Contact Information</h2>
                
                <div className="space-y-6 mb-8">
                  {/* Company Card */}
                  <Card className="border-2 border-purple-100 bg-gradient-to-r from-purple-50 to-blue-50">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Building2 className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-bold text-lg mb-1">GLINETECH TECHNOLOGY PRIVATE LIMITED</h3>
                          <p className="text-sm text-gray-600 font-medium">CIN: U62099HR2024PTC125308</p>
                          <p className="text-sm text-gray-600 mt-2">
                            <strong>Registered Address:</strong><br />
                            454, SURYA VIHAR PART 2, Amarnagar (Faridabad),<br />
                            Faridabad, Faridabad- 121003, Haryana, India
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Email */}
                  <Card className="border-2 border-blue-100 hover:shadow-lg transition-all">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                          <Mail className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-bold mb-1">Email Us</h3>
                          <a 
                            href="mailto:support@marketiq.click" 
                            className="text-blue-600 hover:text-blue-700 font-medium"
                            data-testid="link-email"
                          >
                            support@marketiq.click
                          </a>
                          <p className="text-sm text-gray-500">Quick response within 24 hours</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Phone */}
                  <Card className="border-2 border-green-100 hover:shadow-lg transition-all">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                          <Phone className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-bold mb-1">Call Us</h3>
                          <a 
                            href="tel:+917042740180" 
                            className="text-green-600 hover:text-green-700 font-medium"
                            data-testid="link-phone"
                          >
                            +91 70427 40180
                          </a>
                          <p className="text-sm text-gray-500">Mon-Sat, 10AM - 8PM IST</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* WhatsApp */}
                  <Card className="border-2 border-emerald-100 hover:shadow-lg transition-all">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center">
                          <SiWhatsapp className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-bold mb-1">WhatsApp</h3>
                          <a 
                            href="https://wa.me/917042740180" 
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-emerald-600 hover:text-emerald-700 font-medium"
                            data-testid="link-whatsapp"
                          >
                            +91 70427 40180
                          </a>
                          <p className="text-sm text-gray-500">Instant chat support</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Business Hours */}
                  <Card className="border-2 border-orange-100">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center">
                          <Clock className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-bold mb-1">Business Hours</h3>
                          <p className="text-gray-700">Monday - Saturday: 10:00 AM - 8:00 PM IST</p>
                          <p className="text-gray-500">Sunday: Closed</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <Card className="border-2 border-purple-200 shadow-xl">
                  <CardHeader className="bg-gradient-to-r from-purple-50 to-blue-50 border-b">
                    <CardTitle className="text-2xl text-center flex items-center justify-center gap-2">
                      <Send className="h-6 w-6 text-purple-600" />
                      Send Us a Message
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-8">
                    <form className="space-y-6" onSubmit={handleSubmit}>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Your Name *
                          </label>
                          <input
                            type="text"
                            name="name"
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            placeholder="John Doe"
                            data-testid="input-name"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            name="email"
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            placeholder="john@example.com"
                            data-testid="input-email"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            placeholder="+91 98765 43210"
                            data-testid="input-phone"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Service Interested In
                          </label>
                          <select
                            name="service"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            data-testid="select-service"
                          >
                            <option value="">Select a service</option>
                            <option value="website-traffic">Website Traffic (Google/Meta Ads)</option>
                            <option value="lead-generation">Lead Generation</option>
                            <option value="website-development">Website Development</option>
                            <option value="crm-automation">CRM & Automation</option>
                            <option value="seo-services">SEO Services</option>
                            <option value="tech-solutions">Tech Solutions (Bots, APIs)</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Message *
                        </label>
                        <textarea
                          name="message"
                          required
                          rows={5}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          placeholder="Tell us about your business and what you're looking to achieve..."
                          data-testid="input-message"
                        />
                      </div>

                      <div className="text-center">
                        <Button
                          type="submit"
                          disabled={isSubmitting}
                          className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 px-12 py-6 text-lg disabled:opacity-50"
                          data-testid="button-submit"
                        >
                          <Send className="mr-2 h-5 w-5" />
                          {isSubmitting ? "Sending..." : "Send Message"}
                        </Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Quick Response Notice */}
        <section className="py-12 px-4 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600">
          <div className="container mx-auto max-w-4xl text-center text-white">
            <MessageSquare className="h-12 w-12 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">Quick Response Guaranteed</h3>
            <p className="text-white/90 max-w-2xl mx-auto">
              We typically respond to all inquiries within 24 hours. For urgent matters, 
              please contact us via WhatsApp for immediate assistance.
            </p>
          </div>
        </section>
      </div>
    </Layout>
  );
}
