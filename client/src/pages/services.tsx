import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Facebook, Globe, MessageSquare, Bot, CheckCircle, ArrowRight, DollarSign, Shield } from "lucide-react";
import { Link } from "wouter";

export default function ServicesPage() {
  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
        {/* Hero */}
        <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Complete marketing and development solutions for Telegram channels - from Meta & Google Ads to custom bot development
          </p>
        </div>
        </section>

        {/* Main Services */}
        <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl space-y-16">
          {/* Meta Ads */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center">
                  <Facebook className="h-8 w-8 text-blue-600" />
                </div>
                <div className="flex gap-2">
                  <Badge className="bg-yellow-100 text-yellow-800 border-yellow-300">SEBI Only</Badge>
                  <Badge className="bg-green-100 text-green-800 border-green-300">Course Sellers</Badge>
                </div>
              </div>
              <h2 className="text-3xl font-bold mb-4">Meta Ads Management</h2>
              <p className="text-gray-600 mb-6">
                Professional Facebook & Instagram advertising exclusively for SEBI registered channels and course sellers. 
                Complete setup with full transparency using your own ad account.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>2 professional landing pages</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Facebook page & ad account setup</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Facebook Pixel + Conversion API</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Meta verification assistance</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Your own ad account - full transparency</span>
                </li>
              </ul>
              <Link href="/services/facebook-ads">
                <Button className="bg-blue-600 hover:bg-blue-700" data-testid="button-meta-ads-learn-more">
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <Card className="border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-purple-50">
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="h-6 w-6 text-blue-600" />
                  <CardTitle>Transparent Pricing</CardTitle>
                </div>
                <div className="space-y-2">
                  <div>
                    <div className="text-3xl font-bold text-blue-600">₹10,000</div>
                    <p className="text-gray-600">One-time setup</p>
                    <p className="text-xs text-gray-500">+ 7 days optimization</p>
                  </div>
                  <div className="border-t pt-2">
                    <div className="text-3xl font-bold text-green-600">15%</div>
                    <p className="text-gray-600">Recurring commission on ad spend</p>
                  </div>
                  <div className="border-t pt-2 bg-yellow-50 -mx-6 -mb-6 px-6 py-3 rounded-b-lg">
                    <div className="font-bold text-yellow-800">Minimum Budget</div>
                    <div className="text-xl font-bold text-yellow-700">₹5,000/day</div>
                    <p className="text-sm text-gray-700">Required for effective campaigns</p>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </div>

          <div className="border-t pt-16"></div>

          {/* Google Ads */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="order-2 md:order-1">
              <Card className="border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-blue-50">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="h-6 w-6 text-purple-600" />
                    <CardTitle>Transparent Pricing</CardTitle>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <div className="text-3xl font-bold text-purple-600">₹20,000</div>
                      <p className="text-gray-600">One-time setup</p>
                      <p className="text-xs text-gray-500">+ 7 days optimization</p>
                    </div>
                    <div className="border-t pt-2">
                      <div className="text-3xl font-bold text-green-600">15%</div>
                      <p className="text-gray-600">Recurring commission on ad spend</p>
                    </div>
                    <div className="border-t pt-2 bg-yellow-50 -mx-6 px-6 py-3">
                      <div className="font-bold text-yellow-800">Minimum Budget</div>
                      <div className="text-xl font-bold text-yellow-700">₹5,000/day</div>
                      <p className="text-sm text-gray-700">Required for effective campaigns</p>
                    </div>
                    <div className="border-t pt-2 bg-gradient-to-r from-blue-100 to-purple-100 -mx-6 -mb-6 px-6 py-3 rounded-b-lg">
                      <div className="font-bold text-blue-700">Combined Package</div>
                      <div className="text-2xl font-bold text-blue-600">₹25,000</div>
                      <p className="text-sm text-gray-700">Meta Ads + Google Ads together</p>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </div>
            <div className="order-1 md:order-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center">
                  <Globe className="h-8 w-8 text-purple-600" />
                </div>
                <div className="flex gap-2">
                  <Badge className="bg-yellow-100 text-yellow-800 border-yellow-300">SEBI Only</Badge>
                  <Badge className="bg-green-100 text-green-800 border-green-300">Course Sellers</Badge>
                </div>
              </div>
              <h2 className="text-3xl font-bold mb-4">Google Ads Management</h2>
              <p className="text-gray-600 mb-6">
                Professional Google Ads campaigns exclusively for SEBI registered channels and course sellers. 
                Complete setup with GTM and Google Analytics 4 integration.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Landing pages with tracking</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Google Tag Manager integration</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Google Analytics 4 setup</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Campaign management & optimization</span>
                </li>
              </ul>
              <Link href="/services/google-ads">
                <Button className="bg-purple-600 hover:bg-purple-700" data-testid="button-google-ads-learn-more">
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="border-t pt-16"></div>

          {/* Telegram Ads */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-16 h-16 bg-cyan-100 rounded-2xl flex items-center justify-center">
                  <MessageSquare className="h-8 w-8 text-cyan-600" />
                </div>
                <Badge className="bg-blue-100 text-blue-800 border-blue-300">All Channel Types</Badge>
              </div>
              <h2 className="text-3xl font-bold mb-4">Telegram Ads Management</h2>
              <p className="text-gray-600 mb-6">
                Native Telegram advertising for all channel types - finance, crypto, forex, education, and more. 
                Quick setup with immediate results.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Channel ads, bot promotions, search</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Crypto payments accepted (USDT/TON)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Quick launch (24-48 hours)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Works for finance, crypto, & all niches</span>
                </li>
              </ul>
              <Link href="/services/telegram-ads">
                <Button className="bg-cyan-600 hover:bg-cyan-700" data-testid="button-telegram-ads-learn-more">
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <Card className="border-2 border-cyan-200 bg-gradient-to-br from-cyan-50 to-blue-50">
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="h-6 w-6 text-cyan-600" />
                  <CardTitle>Crypto-Friendly Pricing</CardTitle>
                </div>
                <div className="space-y-2">
                  <div>
                    <div className="text-3xl font-bold text-cyan-600">$50 USDT</div>
                    <p className="text-gray-600">One-time setup</p>
                    <p className="text-xs text-gray-500">+ 7 days optimization</p>
                  </div>
                  <div className="border-t pt-2">
                    <div className="text-3xl font-bold text-green-600">15%</div>
                    <p className="text-gray-600">Commission on ad spend</p>
                  </div>
                  <div className="border-t pt-2 bg-blue-50 -mx-6 px-6 py-2 rounded">
                    <p className="text-sm text-gray-700"><strong>Payment:</strong> USDT or TON only</p>
                  </div>
                  <div className="bg-yellow-50 -mx-6 -mb-6 px-6 py-3 rounded-b-lg">
                    <div className="font-bold text-yellow-800">Minimum Budget</div>
                    <div className="text-xl font-bold text-yellow-700">₹5,000/day</div>
                    <p className="text-sm text-gray-700">Required for effective campaigns</p>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </div>

          <div className="border-t pt-16"></div>

          {/* Bot & Website Development */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="order-2 md:order-1">
              <Card className="border-2 border-green-200 bg-gradient-to-br from-green-50 to-blue-50">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="h-6 w-6 text-green-600" />
                    <CardTitle>Custom Pricing</CardTitle>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <div className="text-2xl font-bold text-green-600">Quote-Based</div>
                      <p className="text-gray-600">Pricing tailored to your needs</p>
                    </div>
                    <div className="border-t pt-2">
                      <p className="text-sm text-gray-700 mb-2">Typical Range:</p>
                      <ul className="text-sm space-y-1 text-gray-600">
                        <li>• Simple bots from ₹10,000</li>
                        <li>• Landing pages from ₹15,000</li>
                        <li>• Advanced solutions from ₹25,000+</li>
                      </ul>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </div>
            <div className="order-1 md:order-2">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-4">
                <Bot className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Telegram Bot & Website Development</h2>
              <p className="text-gray-600 mb-6">
                Custom Telegram bots and professional websites tailored to your exact needs. 
                From trading bots to e-commerce platforms.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Trading signal & subscription bots</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Payment collection & automation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Landing pages & full websites</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Custom solutions for any workflow</span>
                </li>
              </ul>
              <Link href="/services/bot-solutions">
                <Button className="bg-green-600 hover:bg-green-700" data-testid="button-bot-solutions-learn-more">
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl opacity-90 mb-8">Schedule a free consultation to discuss your requirements</p>
          <Link href="/contact">
            <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100" data-testid="button-cta">
              Book Free Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
        </section>
      </div>
    </Layout>
  );
}
