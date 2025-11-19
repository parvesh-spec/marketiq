import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, MessageSquare, Zap, Target, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function TelegramAdsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 to-white">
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
      <section className="py-20 px-4 bg-gradient-to-r from-cyan-600 to-cyan-700 text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <MessageSquare className="h-10 w-10" />
          </div>
          <h1 className="text-5xl font-bold mb-4">Telegram Native Advertising</h1>
          <p className="text-xl opacity-90 mb-8">
            Promote your channel using Telegram's official advertising platform - quick, affordable, and effective
          </p>
          <Link href="/contact">
            <Button size="lg" variant="secondary" className="bg-white text-cyan-600 hover:bg-gray-100" data-testid="button-hero-cta">
              Get Started Today
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Perfect For */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Perfect For All Channel Types</h2>
            <p className="text-xl text-gray-600">Native advertising works great for any Telegram channel</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="text-3xl mb-2">📈</div>
                <h3 className="font-bold mb-2">Stock Market</h3>
                <p className="text-sm text-gray-600">Research, analysis, and trading signals</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="text-3xl mb-2">₿</div>
                <h3 className="font-bold mb-2">Cryptocurrency</h3>
                <p className="text-sm text-gray-600">Crypto news, signals, and education</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="text-3xl mb-2">💱</div>
                <h3 className="font-bold mb-2">Forex Trading</h3>
                <p className="text-sm text-gray-600">Forex analysis and trading signals</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="text-3xl mb-2">🎯</div>
                <h3 className="font-bold mb-2">Any Niche</h3>
                <p className="text-sm text-gray-600">News, education, entertainment, and more</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Telegram Ads */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Why Choose Telegram Ads?</h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">Quick Setup</div>
                    <div className="text-gray-600">Get your campaign running in 24-48 hours</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">Budget-Friendly</div>
                    <div className="text-gray-600">Start with as little as ₹5,000 per campaign</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">Targeted Reach</div>
                    <div className="text-gray-600">Show ads to users of similar channels</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">Native Format</div>
                    <div className="text-gray-600">Ads appear naturally in user feeds</div>
                  </div>
                </li>
              </ul>
            </div>
            <div className="space-y-6">
              <Card className="bg-gradient-to-br from-cyan-50 to-blue-50 border-2 border-cyan-200">
                <CardHeader>
                  <Zap className="h-8 w-8 text-cyan-600 mb-2" />
                  <CardTitle>Fast Results</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Telegram ads deliver immediate results. Most campaigns start showing subscribers 
                    within the first 24-48 hours of launch.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200">
                <CardHeader>
                  <Target className="h-8 w-8 text-blue-600 mb-2" />
                  <CardTitle>Precise Targeting</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Advertise to users of channels in your niche. Perfect for reaching highly 
                    relevant audiences interested in your content.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">Simple process to get your campaign running</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-xl font-bold text-cyan-600">1</span>
                </div>
                <h3 className="font-bold mb-2">Share Channel Details</h3>
                <p className="text-gray-600">
                  Tell us about your channel and target audience
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-xl font-bold text-cyan-600">2</span>
                </div>
                <h3 className="font-bold mb-2">We Setup Campaign</h3>
                <p className="text-gray-600">
                  Create and launch your ad campaign on Telegram's platform
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-xl font-bold text-cyan-600">3</span>
                </div>
                <h3 className="font-bold mb-2">Get Subscribers</h3>
                <p className="text-gray-600">
                  Watch your subscriber count grow with targeted exposure
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-4xl">
          <Card className="p-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Affordable Pricing</h2>
            <div className="text-5xl font-bold text-cyan-600 mb-4">Starting at ₹5,000</div>
            <p className="text-xl text-gray-600 mb-8">per campaign</p>
            <ul className="text-left max-w-md mx-auto space-y-3 mb-8">
              <li className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                Campaign setup and management
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                Targeted channel selection
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                Performance tracking
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                Campaign report
              </li>
            </ul>
            <Link href="/contact">
              <Button size="lg" className="bg-gradient-to-r from-cyan-600 to-blue-600" data-testid="button-get-started">
                Get Started Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Grow Your Channel?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Start your Telegram ad campaign today
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-gradient-to-r from-cyan-600 to-blue-600" data-testid="button-cta">
              Contact Us
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
