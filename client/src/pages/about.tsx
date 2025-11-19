import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { TrendingUp, Users, Award, Target, Shield, Zap, Mail, Phone, MessageSquare, MapPin } from "lucide-react";
import { Layout } from "@/components/layout";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function AboutPage() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "We'll get back to you within 24 hours.",
    });
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <Layout>
      <div className="bg-gradient-to-b from-blue-50 to-white">
        {/* Hero */}
        <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="container mx-auto text-center">
            <h1 className="text-5xl font-bold mb-4">About MarketIQ</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Empowering Telegram channels with cutting-edge marketing solutions
            </p>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Our Story</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                MarketIQ was founded with a simple mission: help Telegram channel owners grow their 
                audience through professional marketing solutions. What started as a landing page 
                generator has evolved into a full-service marketing agency specializing in Telegram 
                channel promotion across Facebook, Google, and Telegram platforms.
              </p>
            </div>
            <div className="text-lg text-gray-600 leading-relaxed space-y-4">
              <p>
                We understand the unique challenges of marketing in the stock market, cryptocurrency, 
                and forex niches. With expertise in SEBI compliance and E2 verification, we help 
                research analysts and financial advisors reach their target audience while staying 
                fully compliant with regulations.
              </p>
              <p>
                Today, we've helped over 500+ Telegram channels reach millions of subscribers, 
                combining technical expertise with marketing excellence to deliver measurable results.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20 px-4 bg-gray-50">
          <div className="container mx-auto max-w-6xl">
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <Target className="h-12 w-12 text-blue-600 mb-4" />
                  <CardTitle className="text-2xl">Our Mission</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed">
                    To empower Telegram channel owners with professional, compliant, and effective 
                    marketing solutions that drive real growth. We believe every channel deserves 
                    access to enterprise-level marketing tools and expertise.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <TrendingUp className="h-12 w-12 text-purple-600 mb-4" />
                  <CardTitle className="text-2xl">Our Vision</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed">
                    To become the #1 marketing partner for Telegram channels across India and beyond. 
                    We're building the complete ecosystem of tools and services that channels need 
                    to succeed in today's competitive landscape.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Our Values</h2>
              <p className="text-xl text-gray-600">The principles that guide everything we do</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">Compliance First</h3>
                <p className="text-gray-600">
                  We prioritize regulatory compliance in all our campaigns, ensuring your 
                  business stays protected.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">Quality Excellence</h3>
                <p className="text-gray-600">
                  Every campaign, every bot, every landing page is crafted with attention 
                  to detail and excellence.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">Client Success</h3>
                <p className="text-gray-600">
                  Your success is our success. We measure our performance by the growth 
                  you achieve.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="container mx-auto max-w-6xl">
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-5xl font-bold mb-2">500+</div>
                <div className="text-lg opacity-90">Channels Served</div>
              </div>
              <div>
                <div className="text-5xl font-bold mb-2">10M+</div>
                <div className="text-lg opacity-90">Subscribers Reached</div>
              </div>
              <div>
                <div className="text-5xl font-bold mb-2">95%</div>
                <div className="text-lg opacity-90">Client Satisfaction</div>
              </div>
              <div>
                <div className="text-5xl font-bold mb-2">3+</div>
                <div className="text-lg opacity-90">Years Experience</div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Why Choose MarketIQ?</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <Shield className="h-8 w-8 text-blue-600 mb-2" />
                  <CardTitle>SEBI Compliance Experts</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Specialized knowledge in regulatory compliance for stock market channels. 
                    We help you navigate E2 verification and SEBI requirements seamlessly.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <Zap className="h-8 w-8 text-purple-600 mb-2" />
                  <CardTitle>Fast Results</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    See measurable growth in your channel within the first month. Our proven 
                    strategies deliver results that matter.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 px-4 bg-gray-50">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-5xl font-bold mb-4">Get In Touch</h2>
              <p className="text-xl text-gray-600">We're here to help you scale your Telegram channel</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Contact Form */}
              <Card>
                <CardHeader>
                  <CardTitle>Send us a message</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Input
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        data-testid="input-name"
                      />
                    </div>
                    <div>
                      <Input
                        type="email"
                        placeholder="Your Email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        data-testid="input-email"
                      />
                    </div>
                    <div>
                      <Input
                        type="tel"
                        placeholder="Your Phone (Optional)"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        data-testid="input-phone"
                      />
                    </div>
                    <div>
                      <Textarea
                        placeholder="Your Message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                        rows={5}
                        data-testid="textarea-message"
                      />
                    </div>
                    <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-purple-600" data-testid="button-submit">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Mail className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <div className="font-semibold">Email</div>
                        <div className="text-gray-600">contact@marketiq.agency</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <Phone className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <div className="font-semibold">Phone</div>
                        <div className="text-gray-600">+91 XXXXX XXXXX</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                        <MessageSquare className="h-5 w-5 text-purple-600" />
                      </div>
                      <div>
                        <div className="font-semibold">WhatsApp</div>
                        <div className="text-gray-600">+91 XXXXX XXXXX</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                        <MapPin className="h-5 w-5 text-orange-600" />
                      </div>
                      <div>
                        <div className="font-semibold">Office</div>
                        <div className="text-gray-600">India</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-600 to-purple-600 text-white">
                  <CardHeader>
                    <CardTitle className="text-white">Prefer WhatsApp?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-white/90 mb-4">Get instant response on WhatsApp</p>
                    <Button variant="secondary" className="w-full" data-testid="button-whatsapp">
                      <MessageSquare className="mr-2 h-5 w-5" />
                      Chat on WhatsApp
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
