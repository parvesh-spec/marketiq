import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Globe, Shield, FileCheck, TrendingUp, BarChart, DollarSign, Zap, AlertCircle, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import googleAdsImage from "../assets/images/Google_Ads_marketing_illustration_f0e2efe9.png";

export default function GoogleAdsPage() {
  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
        {/* Hero */}
        <section className="py-20 px-4 bg-gradient-to-r from-purple-600 to-purple-700 text-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left">
              <div className="flex gap-2 justify-center md:justify-start mb-4">
                <Badge className="bg-white/20">SEBI Registered Only</Badge>
                <Badge className="bg-white/20">Course Sellers</Badge>
              </div>
              <h1 className="text-5xl font-bold mb-4">Google Ads Management</h1>
              <p className="text-xl opacity-90 mb-8">
                Professional Google Ads campaigns exclusively for SEBI registered channels and course sellers with complete setup and analytics
              </p>
              <Link href="/contact">
                <Button size="lg" variant="secondary" className="bg-white text-purple-600 hover:bg-gray-100" data-testid="button-hero-cta">
                  Get Started Today
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
            <div className="flex justify-center">
              <div className="w-full max-w-md aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src={googleAdsImage} 
                  alt="Google Ads Marketing" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
        </section>

        {/* Eligibility Section */}
        <section className="py-20 px-4 bg-yellow-50 border-y border-yellow-200">
        <div className="container mx-auto max-w-4xl text-center">
          <Shield className="h-16 w-16 text-yellow-600 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4">Who Can Apply?</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <div className="bg-white p-6 rounded-lg">
              <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-3" />
              <h3 className="font-bold mb-2">SEBI Registered Channels</h3>
              <p className="text-gray-600">Telegram channels with valid SEBI registration for stock market research and analysis</p>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-3" />
              <h3 className="font-bold mb-2">Course Sellers</h3>
              <p className="text-gray-600">Educational course creators selling trading, finance, or skill development courses</p>
            </div>
          </div>
        </div>
        </section>

        {/* Pricing */}
        <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Transparent Pricing</h2>
            <p className="text-xl text-gray-600">Complete setup with advanced tracking and analytics</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <Card className="border-2 border-purple-200">
              <CardHeader className="bg-gradient-to-r from-purple-50 to-purple-100">
                <DollarSign className="h-10 w-10 text-purple-600 mb-2" />
                <CardTitle className="text-2xl">One-Time Setup</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="text-4xl font-bold text-purple-600 mb-2">₹20,000</div>
                <p className="text-sm text-gray-600 mb-4">Includes 7 days optimization</p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Landing Pages Creation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Google Ads Account Setup</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Google Tag Manager (GTM) Integration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Google Analytics 4 Setup</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Conversion Tracking Setup</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Campaign Strategy & Structure</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 border-green-200">
              <CardHeader className="bg-gradient-to-r from-green-50 to-green-100">
                <TrendingUp className="h-10 w-10 text-green-600 mb-2" />
                <CardTitle className="text-2xl">Recurring Commission</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="text-4xl font-bold text-green-600 mb-4">15%</div>
                <p className="text-gray-600 mb-4">of your monthly ad spend</p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Professional Campaign Management</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Keyword Research & Optimization</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Ad Copy Testing & Refinement</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Bid Strategy Optimization</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Weekly Performance Reports</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-300">
              <CardContent className="p-8 text-center">
                <Zap className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-4">Combined Package</h3>
                <div className="text-4xl font-bold text-blue-600 mb-2">₹25,000</div>
                <p className="text-lg text-gray-700 mb-4">Meta + Google Ads Setup (Save ₹5,000!)</p>
                <p className="text-gray-600 text-sm">
                  Complete setup for both platforms with all tracking and 15% commission on ad spend.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-300">
              <CardContent className="p-8">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-8 w-8 text-yellow-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-xl mb-2">Minimum Budget Required</h3>
                    <p className="text-gray-700">
                      Minimum daily ad spend of <span className="font-bold text-yellow-700 text-lg">₹5,000/day</span> required 
                      for effective campaign performance and meaningful results.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        </section>

        {/* What We Do */}
        <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Comprehensive Google Ads Management</h2>
            <p className="text-xl text-gray-600">Everything you need for successful Google advertising</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <FileCheck className="h-8 w-8 text-purple-600 mb-2" />
                <CardTitle>Complete Setup</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Full Google Ads account configuration with GTM and Google Analytics integration
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <BarChart className="h-8 w-8 text-blue-600 mb-2" />
                <CardTitle>Advanced Tracking</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Google Tag Manager and GA4 setup for detailed conversion tracking and analytics
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <TrendingUp className="h-8 w-8 text-green-600 mb-2" />
                <CardTitle>Campaign Management</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Professional Search and Display campaign creation and ongoing optimization
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
        </section>

        {/* Process */}
        <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Process</h2>
            <p className="text-xl text-gray-600">Complete Google Ads setup in 5 steps</p>
          </div>
          <div className="grid md:grid-cols-5 gap-6">
            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-xl font-bold text-purple-600">1</span>
                </div>
                <h3 className="font-bold mb-2">Strategy Session</h3>
                <p className="text-gray-600">
                  Understand your goals and target audience
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-xl font-bold text-purple-600">2</span>
                </div>
                <h3 className="font-bold mb-2">Technical Setup</h3>
                <p className="text-gray-600">
                  Configure GTM, GA4, and ad account
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-xl font-bold text-purple-600">3</span>
                </div>
                <h3 className="font-bold mb-2">Landing Pages</h3>
                <p className="text-gray-600">
                  Create optimized landing pages
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-xl font-bold text-purple-600">4</span>
                </div>
                <h3 className="font-bold mb-2">Campaign Launch</h3>
                <p className="text-gray-600">
                  Launch targeted campaigns
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-xl font-bold text-purple-600">5</span>
                </div>
                <h3 className="font-bold mb-2">Optimize & Scale</h3>
                <p className="text-gray-600">
                  Continuous optimization
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
        </section>

        {/* Why Google Ads */}
        <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Why Google Ads for Your Business?</h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">High Intent Traffic</div>
                    <div className="text-gray-600">Reach users actively searching for your services</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">Keyword Targeting</div>
                    <div className="text-gray-600">Target specific terms and topics relevant to your niche</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">Quality Subscribers</div>
                    <div className="text-gray-600">Get subscribers genuinely interested in your content</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">Advanced Analytics</div>
                    <div className="text-gray-600">Track every conversion with GTM and Google Analytics 4</div>
                  </div>
                </li>
              </ul>
            </div>
            <Card className="p-8 bg-gradient-to-br from-purple-50 to-blue-50">
              <h3 className="text-2xl font-bold mb-6">Complete Package Includes:</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Custom Landing Pages
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Google Ads Account Setup
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Google Tag Manager Integration
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Google Analytics 4 Configuration
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Conversion Tracking Setup
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Campaign Strategy & Launch
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Ongoing Management & Optimization
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Weekly Performance Reports
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Your Own Ad Account - Full Transparency
                </li>
              </ul>
              <div className="mt-6 pt-6 border-t">
                <div className="text-3xl font-bold text-purple-600 mb-2">₹20,000 Setup + 15% Commission</div>
                <Link href="/contact">
                  <Button className="w-full bg-gradient-to-r from-purple-600 to-blue-600" data-testid="button-get-quote">
                    Get Started Now
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Scale with Google Ads?</h2>
          <p className="text-xl opacity-90 mb-8">
            Let's set up Google Ads with complete tracking for your SEBI registered channel or course
          </p>
          <Link href="/contact">
            <Button size="lg" variant="secondary" className="bg-white text-purple-600 hover:bg-gray-100" data-testid="button-cta">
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
