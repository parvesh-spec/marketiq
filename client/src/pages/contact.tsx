import { Layout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MessageSquare, MapPin, Send, Facebook, Globe, Bot, ArrowRight } from "lucide-react";
import { SiWhatsapp, SiTelegram } from "react-icons/si";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Link } from "wouter";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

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

      // Reset form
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

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-16">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Get In Touch
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Ready to scale your Telegram channel? Let's discuss how we can help you achieve your marketing goals.
              </p>
            </div>

            {/* Services Section */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-center mb-8">Our Services</h2>
              <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {/* Meta Ads */}
                <Card className="border-2 border-blue-200 hover:shadow-xl transition-all hover:-translate-y-1">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Facebook className="h-8 w-8 text-blue-600" />
                    </div>
                    <h3 className="text-lg font-bold mb-2">Meta Ads</h3>
                    <p className="text-sm text-gray-600 mb-4">Facebook & Instagram advertising for SEBI channels</p>
                    <Link href="/services/facebook-ads">
                      <Button variant="outline" size="sm" className="w-full" data-testid="button-meta-ads">
                        Learn More <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>

                {/* Google Ads */}
                <Card className="border-2 border-purple-200 hover:shadow-xl transition-all hover:-translate-y-1">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Globe className="h-8 w-8 text-purple-600" />
                    </div>
                    <h3 className="text-lg font-bold mb-2">Google Ads</h3>
                    <p className="text-sm text-gray-600 mb-4">Search & Display campaigns for maximum reach</p>
                    <Link href="/services/google-ads">
                      <Button variant="outline" size="sm" className="w-full" data-testid="button-google-ads">
                        Learn More <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>

                {/* Telegram Ads */}
                <Card className="border-2 border-cyan-200 hover:shadow-xl transition-all hover:-translate-y-1">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-cyan-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <SiTelegram className="h-8 w-8 text-cyan-600" />
                    </div>
                    <h3 className="text-lg font-bold mb-2">Telegram Ads</h3>
                    <p className="text-sm text-gray-600 mb-4">Native advertising on Telegram platform</p>
                    <Link href="/services/telegram-ads">
                      <Button variant="outline" size="sm" className="w-full" data-testid="button-telegram-ads">
                        Learn More <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>

                {/* Bot Solutions */}
                <Card className="border-2 border-green-200 hover:shadow-xl transition-all hover:-translate-y-1">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Bot className="h-8 w-8 text-green-600" />
                    </div>
                    <h3 className="text-lg font-bold mb-2">Bot & Web Dev</h3>
                    <p className="text-sm text-gray-600 mb-4">Custom Telegram bots and websites</p>
                    <Link href="/services/bot-solutions">
                      <Button variant="outline" size="sm" className="w-full" data-testid="button-bot-solutions">
                        Learn More <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Contact Cards */}
            <div className="grid md:grid-cols-2 gap-6 mb-12 max-w-3xl mx-auto">
              {/* Email */}
              <Card className="border-2 border-blue-200 hover:shadow-xl transition-all hover:-translate-y-1">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Mail className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Email Us</h3>
                  <p className="text-gray-600 mb-4">Quick response within 24 hours</p>
                  <a 
                    href="mailto:support@marketiq.click" 
                    className="text-blue-600 hover:text-blue-700 font-semibold"
                    data-testid="link-email"
                  >
                    support@marketiq.click
                  </a>
                </CardContent>
              </Card>

              {/* WhatsApp */}
              <Card className="border-2 border-green-200 hover:shadow-xl transition-all hover:-translate-y-1">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <SiWhatsapp className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">WhatsApp</h3>
                  <p className="text-gray-600 mb-4">Instant chat support</p>
                  <a 
                    href="https://wa.me/917056636354" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-600 hover:text-green-700 font-semibold"
                    data-testid="link-whatsapp"
                  >
                    +91 70566 36354
                  </a>
                </CardContent>
              </Card>
            </div>

            {/* Main Contact Form */}
            <Card className="border-2 border-purple-200 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 border-b">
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
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="+91 70566 36354"
                        data-testid="input-phone"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Service Interested In
                      </label>
                      <select
                        name="service"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        data-testid="select-service"
                      >
                        <option value="">Select a service</option>
                        <option value="meta-ads">Meta Ads Management</option>
                        <option value="google-ads">Google Ads Management</option>
                        <option value="telegram-ads">Telegram Ads Management</option>
                        <option value="bot-solutions">Bot & Website Development</option>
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
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Tell us about your channel and marketing goals..."
                      data-testid="input-message"
                    />
                  </div>

                  <div className="text-center">
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-12 py-6 text-lg disabled:opacity-50"
                      data-testid="button-submit"
                    >
                      <Send className="mr-2 h-5 w-5" />
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>

            {/* Business Hours */}
            <div className="mt-12 text-center">
              <Card className="border-2 border-blue-200 inline-block">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <MapPin className="h-8 w-8 text-blue-600" />
                    <div className="text-left">
                      <h3 className="font-bold text-lg mb-1">Business Hours</h3>
                      <p className="text-gray-600">Monday - Saturday: 10:00 AM - 8:00 PM IST</p>
                      <p className="text-gray-600">Sunday: Closed</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Response Notice */}
            <div className="mt-8 bg-gradient-to-r from-blue-100 to-purple-100 border-2 border-blue-300 rounded-2xl p-6 text-center">
              <MessageSquare className="h-12 w-12 text-blue-600 mx-auto mb-3" />
              <h3 className="text-xl font-bold mb-2">Quick Response Guaranteed</h3>
              <p className="text-gray-700 max-w-2xl mx-auto">
                We typically respond to all inquiries within 24 hours. For urgent matters, 
                please contact us via WhatsApp for immediate assistance.
              </p>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
