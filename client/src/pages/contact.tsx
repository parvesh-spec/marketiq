import { Layout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MessageSquare, MapPin, Send } from "lucide-react";
import { SiWhatsapp, SiTelegram } from "react-icons/si";

export default function ContactPage() {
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

            {/* Contact Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {/* Email */}
              <Card className="border-2 border-blue-200 hover:shadow-xl transition-all hover:-translate-y-1">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Mail className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Email Us</h3>
                  <p className="text-gray-600 mb-4">Quick response within 24 hours</p>
                  <a 
                    href="mailto:contact@marketiq.agency" 
                    className="text-blue-600 hover:text-blue-700 font-semibold"
                    data-testid="link-email"
                  >
                    contact@marketiq.agency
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
                    href="https://wa.me/919876543210" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-600 hover:text-green-700 font-semibold"
                    data-testid="link-whatsapp"
                  >
                    +91 98765 43210
                  </a>
                </CardContent>
              </Card>

              {/* Telegram */}
              <Card className="border-2 border-cyan-200 hover:shadow-xl transition-all hover:-translate-y-1">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-cyan-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <SiTelegram className="h-8 w-8 text-cyan-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Telegram</h3>
                  <p className="text-gray-600 mb-4">Direct messaging</p>
                  <a 
                    href="https://t.me/marketiq_support" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-600 hover:text-cyan-700 font-semibold"
                    data-testid="link-telegram"
                  >
                    @marketiq_support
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
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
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
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="+91 98765 43210"
                        data-testid="input-phone"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Service Interested In
                      </label>
                      <select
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
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-12 py-6 text-lg"
                      data-testid="button-submit"
                    >
                      <Send className="mr-2 h-5 w-5" />
                      Send Message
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
                please contact us via WhatsApp or Telegram for immediate assistance.
              </p>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
