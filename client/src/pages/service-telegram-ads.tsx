import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, MessageSquare, Zap, Target, DollarSign, AlertCircle, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import telegramAdsImage from "../assets/images/Telegram_Ads_platform_illustration_53b44064.png";

export default function TelegramAdsPage() {
  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-b from-cyan-50 to-white">
        {/* Hero */}
        <section className="py-20 px-4 bg-gradient-to-r from-cyan-600 to-cyan-700 text-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left">
              <div className="flex gap-2 justify-center md:justify-start mb-4">
                <Badge className="bg-white/20">All Channel Types</Badge>
                <Badge className="bg-white/20">USDT & TON Accepted</Badge>
              </div>
              <h1 className="text-5xl font-bold mb-4">Telegram Ads Management</h1>
              <p className="text-xl opacity-90 mb-8">
                Native Telegram advertising for channels, bots, and search - perfect for finance, crypto, and all channel types
              </p>
              <Link href="/contact">
                <Button size="lg" variant="secondary" className="bg-white text-cyan-600 hover:bg-gray-100" data-testid="button-hero-cta">
                  Get Started Today
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
            <div className="flex justify-center">
              <div className="w-full max-w-md aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src={telegramAdsImage} 
                  alt="Telegram Ads Platform" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
        </section>

        {/* Pricing */}
        <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-xl text-gray-600">Crypto-friendly payment options</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="border-2 border-cyan-200">
              <CardHeader className="bg-gradient-to-r from-cyan-50 to-cyan-100">
                <DollarSign className="h-10 w-10 text-cyan-600 mb-2" />
                <CardTitle className="text-2xl">Setup Cost</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="text-4xl font-bold text-cyan-600 mb-2">$50 USDT</div>
                <p className="text-gray-600 mb-1">One-time setup fee</p>
                <p className="text-sm text-gray-500 mb-4">Includes 7 days optimization</p>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <p className="text-sm font-semibold text-blue-800 mb-1">Payment Methods:</p>
                  <p className="text-sm text-gray-700">USDT or TON only</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-green-200">
              <CardHeader className="bg-gradient-to-r from-green-50 to-green-100">
                <DollarSign className="h-10 w-10 text-green-600 mb-2" />
                <CardTitle className="text-2xl">Commission</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="text-4xl font-bold text-green-600 mb-2">15%</div>
                <p className="text-gray-600 mb-4">Of your monthly ad spend</p>
                <div className="bg-green-50 p-3 rounded-lg">
                  <p className="text-sm font-semibold text-green-800 mb-1">Ongoing Management:</p>
                  <p className="text-sm text-gray-700">Optimization & reporting included</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-2 border-cyan-200 bg-gradient-to-br from-cyan-50 to-blue-50">
            <CardContent className="p-8 text-center">
              
              <div className="flex items-start gap-3 justify-center mb-6">
                <AlertCircle className="h-6 w-6 text-cyan-600 flex-shrink-0 mt-1" />
                <div className="text-left">
                  <h3 className="font-bold text-lg mb-2">Minimum Daily Budget Requirement</h3>
                  <p className="text-gray-700">
                    To run effective ad campaigns, a minimum daily ad spend of <span className="font-bold text-cyan-600">₹5,000/day</span> is required. 
                    This ensures your ads get enough reach and visibility to deliver meaningful results.
                  </p>
                </div>
              </div>

              <ul className="text-left max-w-md mx-auto space-y-3">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Campaign setup and configuration
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Targeted channel selection
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Ad creative optimization
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Daily performance monitoring
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Weekly performance reports
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
        </section>

        {/* Perfect For */}
        <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Perfect For All Channel Types</h2>
            <p className="text-xl text-gray-600">Native advertising works great for any Telegram channel</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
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
                <h3 className="font-bold mb-2">Forex & Finance</h3>
                <p className="text-sm text-gray-600">Forex analysis and financial education</p>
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

        {/* Ad Types */}
        <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Where Your Ads Appear</h2>
            <p className="text-xl text-gray-600">Multiple placement options for maximum reach</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 border-cyan-200">
              <CardHeader>
                <MessageSquare className="h-10 w-10 text-cyan-600 mb-2" />
                <CardTitle>Channel Ads</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Your ads appear in similar channels, reaching users already interested in your niche
                </p>
                <Badge variant="outline" className="bg-cyan-50">Most Popular</Badge>
              </CardContent>
            </Card>
            <Card className="border-2 border-blue-200">
              <CardHeader>
                <Target className="h-10 w-10 text-blue-600 mb-2" />
                <CardTitle>Bot Promotions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Promote your bot directly to users who engage with similar bots
                </p>
                <Badge variant="outline" className="bg-blue-50">High Engagement</Badge>
              </CardContent>
            </Card>
            <Card className="border-2 border-purple-200">
              <CardHeader>
                <Zap className="h-10 w-10 text-purple-600 mb-2" />
                <CardTitle>Search Results</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Appear in Telegram search results when users look for relevant content
                </p>
                <Badge variant="outline" className="bg-purple-50">High Intent</Badge>
              </CardContent>
            </Card>
          </div>
        </div>
        </section>

        {/* Why Telegram Ads */}
        <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Why Choose Telegram Ads?</h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">Quick Setup</div>
                    <div className="text-gray-600">Get your campaign running in 24-48 hours with no setup fees</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">Targeted Reach</div>
                    <div className="text-gray-600">Show ads to users of similar channels in your niche</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">Native Format</div>
                    <div className="text-gray-600">Ads appear naturally in user feeds for better engagement</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">All Channel Types</div>
                    <div className="text-gray-600">Works for finance, crypto, education, news, and any niche</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">Fast Results</div>
                    <div className="text-gray-600">See subscriber growth within the first 24-48 hours</div>
                  </div>
                </li>
              </ul>
            </div>
            <div className="space-y-6">
              <Card className="bg-gradient-to-br from-cyan-50 to-blue-50 border-2 border-cyan-200">
                <CardHeader>
                  <Zap className="h-8 w-8 text-cyan-600 mb-2" />
                  <CardTitle>Immediate Results</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Telegram ads deliver fast results. Most campaigns start showing subscribers 
                    within the first 24-48 hours of launch. Perfect for rapid channel growth.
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
                    relevant audiences interested in your content - whether it's finance, crypto, or any other topic.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
        </section>

        {/* How It Works */}
        <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">Simple process to get your campaign running</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-xl font-bold text-cyan-600">1</span>
                </div>
                <h3 className="font-bold mb-2">Share Details</h3>
                <p className="text-gray-600">
                  Tell us about your channel, niche, and target audience
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-xl font-bold text-cyan-600">2</span>
                </div>
                <h3 className="font-bold mb-2">Campaign Setup</h3>
                <p className="text-gray-600">
                  We create and configure your Telegram ad campaign
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-xl font-bold text-cyan-600">3</span>
                </div>
                <h3 className="font-bold mb-2">Go Live</h3>
                <p className="text-gray-600">
                  Launch your ads and start reaching targeted users
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-xl font-bold text-cyan-600">4</span>
                </div>
                <h3 className="font-bold mb-2">Grow & Optimize</h3>
                <p className="text-gray-600">
                  Watch your subscribers grow while we optimize
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Grow Your Channel?</h2>
          <p className="text-xl opacity-90 mb-2">
            Start your Telegram ad campaign today
          </p>
          <p className="text-lg opacity-80 mb-8">
            15% commission, no setup fees, ₹5,000/day minimum budget
          </p>
          <Link href="/contact">
            <Button size="lg" variant="secondary" className="bg-white text-cyan-600 hover:bg-gray-100" data-testid="button-cta">
              Get Started Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
        </section>
      </div>
    </Layout>
  );
}
