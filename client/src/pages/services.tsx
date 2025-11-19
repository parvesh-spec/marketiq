import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Facebook, Globe, MessageSquare, Bot, Code, Sparkles, CheckCircle, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link href="/">
              <div className="flex items-center gap-2 cursor-pointer">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">M</span>
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  MarketIQ
                </span>
              </div>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors">Home</Link>
              <Link href="/services" className="text-blue-600 font-semibold">Services</Link>
              <Link href="/contact" className="text-gray-700 hover:text-blue-600 transition-colors">Contact</Link>
            </nav>
            <Link href="/auth">
              <Button>Login</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Complete marketing and development solutions for your Telegram channel
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl space-y-16">
          {/* Facebook Ads */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
                <Facebook className="h-8 w-8 text-blue-600" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Facebook Ads for Telegram</h2>
              <p className="text-gray-600 mb-6">
                Professional Facebook advertising campaigns designed specifically for Telegram channels. 
                Get quality subscribers with conversion tracking and analytics.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Facebook Pixel integration & setup</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Ad campaign creation & optimization</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Audience targeting & retargeting</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Performance analytics & reporting</span>
                </li>
              </ul>
              <Link href="/contact">
                <Button className="bg-blue-600 hover:bg-blue-700" data-testid="button-fb-ads">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <Card className="border-2">
              <CardHeader>
                <CardTitle>Starting from ₹15,000/month</CardTitle>
                <CardDescription>Includes campaign setup, management & optimization</CardDescription>
              </CardHeader>
            </Card>
          </div>

          <div className="border-t pt-16"></div>

          {/* Google Ads */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="order-2 md:order-1">
              <Card className="border-2 border-purple-200">
                <CardHeader>
                  <CardTitle>Starting from ₹20,000/month</CardTitle>
                  <CardDescription>SEBI compliant campaigns with E2 verification support</CardDescription>
                </CardHeader>
              </Card>
            </div>
            <div className="order-1 md:order-2">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-4">
                <Globe className="h-8 w-8 text-purple-600" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Google Ads (SEBI Compliant)</h2>
              <p className="text-gray-600 mb-6">
                Specialized Google Ads campaigns for SEBI registered research analysts. 
                We handle E2 verification, compliance, and campaign optimization.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>E2 verification process assistance</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>SEBI compliance adherence</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Keyword research & campaign setup</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Landing page optimization</span>
                </li>
              </ul>
              <Link href="/contact">
                <Button className="bg-purple-600 hover:bg-purple-700" data-testid="button-google-ads">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="border-t pt-16"></div>

          {/* Telegram Ads */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="w-16 h-16 bg-cyan-100 rounded-2xl flex items-center justify-center mb-4">
                <MessageSquare className="h-8 w-8 text-cyan-600" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Telegram Native Ads</h2>
              <p className="text-gray-600 mb-6">
                Advertise your channel using Telegram's native advertising platform. 
                Perfect for Stock, Crypto, Forex, and all types of channels.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Quick campaign setup (24-48 hours)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Targeted to relevant channels</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Affordable pricing options</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Performance tracking</span>
                </li>
              </ul>
              <Link href="/contact">
                <Button className="bg-cyan-600 hover:bg-cyan-700" data-testid="button-telegram-ads">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <Card className="border-2 border-cyan-200">
              <CardHeader>
                <CardTitle>Starting from ₹5,000/campaign</CardTitle>
                <CardDescription>Budget-friendly option with quick results</CardDescription>
              </CardHeader>
            </Card>
          </div>

          <div className="border-t pt-16"></div>

          {/* Bot Solutions */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="order-2 md:order-1">
              <Card className="border-2 border-green-200">
                <CardHeader>
                  <CardTitle>Starting from ₹10,000</CardTitle>
                  <CardDescription>Custom pricing based on bot complexity</CardDescription>
                </CardHeader>
              </Card>
            </div>
            <div className="order-1 md:order-2">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-4">
                <Bot className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Custom Telegram Bots</h2>
              <p className="text-gray-600 mb-6">
                We develop custom Telegram bots for any use case - from trading signals 
                to payment collection and automation.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Trading signal bots</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Subscription management bots</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Payment collection integration</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Custom automation workflows</span>
                </li>
              </ul>
              <Link href="/contact">
                <Button className="bg-green-600 hover:bg-green-700" data-testid="button-bot-solutions">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Additional Services</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <Code className="h-8 w-8 text-blue-600 mb-2" />
                <CardTitle>Custom Landing Pages</CardTitle>
                <CardDescription>Professional landing pages designed for conversions</CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <Globe className="h-8 w-8 text-purple-600 mb-2" />
                <CardTitle>Website Development</CardTitle>
                <CardDescription>Full-featured websites for your business</CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <Sparkles className="h-8 w-8 text-green-600 mb-2" />
                <CardTitle>AI Automation</CardTitle>
                <CardDescription>Automate your business with AI solutions</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-gray-600 mb-8">Schedule a free consultation to discuss your requirements</p>
          <Link href="/contact">
            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600" data-testid="button-cta">
              Book Free Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
