import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Facebook, TrendingUp, Target, BarChart, Shield, DollarSign, FileCheck, AlertCircle, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import metaAdsImage from "../assets/images/Meta_Ads_management_illustration_a829623d.png";

export default function FacebookAdsPage() {
  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
        {/* Hero */}
        <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left">
              <div className="flex gap-2 justify-center md:justify-start mb-4">
                <Badge className="bg-white/20">SEBI Registered Only</Badge>
                <Badge className="bg-white/20">Course Sellers</Badge>
              </div>
              <h1 className="text-5xl font-bold mb-4">Meta Ads Management</h1>
              <p className="text-xl opacity-90 mb-8">
                Professional Facebook & Instagram ad management exclusively for SEBI registered channels and course sellers
              </p>
              <Link href="/contact">
                <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100" data-testid="button-hero-cta">
                  Get Started Today
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
            <div className="flex justify-center">
              <div className="w-full max-w-md aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src={metaAdsImage} 
                  alt="Meta Ads Management" 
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
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Transparent Pricing</h2>
            <p className="text-xl text-gray-600">No hidden costs. Full transparency with your own ad account.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <Card className="border-2 border-blue-200">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100">
                <DollarSign className="h-10 w-10 text-blue-600 mb-2" />
                <CardTitle className="text-2xl">One-Time Setup</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="text-4xl font-bold text-blue-600 mb-2">₹10,000</div>
                <p className="text-sm text-gray-600 mb-4">Includes 7 days optimization</p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>2 Professional Landing Pages</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Facebook Page Creation & Setup</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Ad Account Configuration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Meta Verification Assistance</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Facebook Pixel Integration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Conversion API Setup</span>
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
                    <span>Professional Ad Management</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Continuous Campaign Optimization</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Daily Monitoring & Adjustments</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>A/B Testing & Strategy</span>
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
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <FileCheck className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-2">Important: Creatives Not Included</h3>
                    <p className="text-gray-700">
                      You will need to provide your own ad creatives (images, videos, copy). We focus on strategy, 
                      setup, optimization, and management.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-300">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-2">Minimum Budget Required</h3>
                    <p className="text-gray-700">
                      Minimum daily ad spend of <span className="font-bold text-yellow-700">₹5,000/day</span> required 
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
            <h2 className="text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-xl text-gray-600">Complete Meta ads management and optimization</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader>
                <Target className="h-8 w-8 text-blue-600 mb-2" />
                <CardTitle>Strategy & Setup</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Complete campaign strategy, audience research, and professional setup on your own ad account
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
                  Daily monitoring, budget optimization, and performance improvements
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <BarChart className="h-8 w-8 text-purple-600 mb-2" />
                <CardTitle>Analytics & Tracking</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Advanced tracking with Pixel and Conversion API for accurate ROI measurement
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Shield className="h-8 w-8 text-orange-600 mb-2" />
                <CardTitle>Full Transparency</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Your own ad account - full access to all data, metrics, and spending details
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
            <p className="text-xl text-gray-600">How we get you started with Meta ads</p>
          </div>
          <div className="grid md:grid-cols-5 gap-6">
            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-xl font-bold text-blue-600">1</span>
                </div>
                <h3 className="font-bold mb-2">Consultation</h3>
                <p className="text-gray-600">
                  Understand your channel, audience, and goals
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-xl font-bold text-blue-600">2</span>
                </div>
                <h3 className="font-bold mb-2">Setup</h3>
                <p className="text-gray-600">
                  Create pages, ad account, and landing pages
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-xl font-bold text-blue-600">3</span>
                </div>
                <h3 className="font-bold mb-2">Verification</h3>
                <p className="text-gray-600">
                  Complete Meta verification process
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-xl font-bold text-blue-600">4</span>
                </div>
                <h3 className="font-bold mb-2">Campaign Launch</h3>
                <p className="text-gray-600">
                  Launch optimized campaigns with your creatives
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-xl font-bold text-blue-600">5</span>
                </div>
                <h3 className="font-bold mb-2">Optimize</h3>
                <p className="text-gray-600">
                  Continuous optimization and reporting
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Why Choose Our Meta Ads Management?</h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">Expert Management</div>
                    <div className="text-gray-600">Dedicated team managing and optimizing your campaigns daily</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">Full Transparency</div>
                    <div className="text-gray-600">Your own ad account means complete access to all data and spending</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">Performance Focused</div>
                    <div className="text-gray-600">We only succeed when you succeed - aligned incentives with 15% commission model</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">Advanced Tracking</div>
                    <div className="text-gray-600">Facebook Pixel + Conversion API for accurate attribution and optimization</div>
                  </div>
                </li>
              </ul>
            </div>
            <Card className="p-8 bg-gradient-to-br from-blue-50 to-purple-50">
              <h3 className="text-2xl font-bold mb-6">Complete Package Includes:</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  2 Custom Landing Pages
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Facebook Page Creation
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Ad Account Setup
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Meta Verification Support
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Facebook Pixel Integration
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Conversion API Setup
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Campaign Strategy & Setup
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Ongoing Management & Optimization
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Weekly Performance Reports
                </li>
              </ul>
              <div className="mt-6 pt-6 border-t">
                <div className="text-3xl font-bold text-blue-600 mb-2">₹10,000 Setup + 15% Commission</div>
                <Link href="/contact">
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600" data-testid="button-get-quote">
                    Get Started Now
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Scale with Meta Ads?</h2>
          <p className="text-xl opacity-90 mb-8">
            Let's create a high-performing advertising strategy for your SEBI registered channel or course
          </p>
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
