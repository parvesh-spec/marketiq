import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, CheckCircle, Facebook, Globe, MessageSquare, Bot, Sparkles, TrendingUp, Shield, Zap } from "lucide-react";
import { Link } from "wouter";
import { Layout } from "@/components/layout";
import { AuthDialog } from "@/components/auth-dialog";
import { useState } from "react";
import heroImage from "../assets/images/Telegram_marketing_growth_illustration_0fddadf4.png";
import analyticsImage from "../assets/images/Analytics_and_data_dashboard_6da14309.png";
import growthImage from "../assets/images/Business_growth_and_scaling_c4166122.png";

export default function HomePage() {
  const [authDialogOpen, setAuthDialogOpen] = useState(false);

  return (
    <Layout>
      <div className="bg-gradient-to-b from-blue-50 via-white to-purple-50">
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="inline-block">
                  <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                    #1 Telegram Marketing Platform
                  </span>
                </div>
                <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                  Scale Your{" "}
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Telegram Channel
                  </span>{" "}
                  with Premium Marketing
                </h1>
                <p className="text-xl text-gray-600">
                  From Facebook & Google Ads to Custom Bots - We provide complete marketing solutions 
                  for Telegram channels. Specialized in Stock Market, Crypto, and Forex niches.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/contact">
                    <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700" data-testid="button-hero-get-started">
                      Get Free Consultation
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    onClick={() => setAuthDialogOpen(true)}
                    data-testid="button-hero-free-landing"
                  >
                    Generate Free Landing Page
                  </Button>
                </div>
                <div className="flex items-center gap-8 pt-4">
                  <div>
                    <div className="text-3xl font-bold text-blue-600">500+</div>
                    <div className="text-sm text-gray-600">Channels Served</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-purple-600">10M+</div>
                    <div className="text-sm text-gray-600">Subscribers Reached</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-green-600">95%</div>
                    <div className="text-sm text-gray-600">Client Satisfaction</div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square rounded-3xl relative overflow-hidden shadow-2xl">
                  <img 
                    src={heroImage} 
                    alt="Telegram Marketing Growth" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-20 px-4 bg-white">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Our Premium Services</h2>
              <p className="text-xl text-gray-600">Complete marketing solutions for your Telegram channel</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-500" data-testid="card-facebook-ads">
                <CardHeader>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <Facebook className="h-6 w-6 text-blue-600" />
                  </div>
                  <CardTitle>Facebook Ads</CardTitle>
                  <CardDescription>
                    Professional Facebook advertising campaigns with conversion tracking
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-4">
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      Pixel integration
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      Campaign management
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      Analytics & reporting
                    </li>
                  </ul>
                  <Link href="/services/facebook-ads">
                    <Button variant="outline" className="w-full" data-testid="button-learn-more-fb">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-all duration-300 border-2 hover:border-purple-500" data-testid="card-google-ads">
                <CardHeader>
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                    <Globe className="h-6 w-6 text-purple-600" />
                  </div>
                  <CardTitle>Google Ads</CardTitle>
                  <CardDescription>
                    Compliant Google Ads for SEBI registered research analysts
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-4">
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      E2 verification support
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      SEBI compliance
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      Campaign optimization
                    </li>
                  </ul>
                  <Link href="/services/google-ads">
                    <Button variant="outline" className="w-full" data-testid="button-learn-more-google">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-all duration-300 border-2 hover:border-cyan-500" data-testid="card-telegram-ads">
                <CardHeader>
                  <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center mb-4">
                    <MessageSquare className="h-6 w-6 text-cyan-600" />
                  </div>
                  <CardTitle>Telegram Ads</CardTitle>
                  <CardDescription>
                    Native Telegram advertising for all types of channels
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-4">
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      Stock, Crypto, Forex
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      Quick setup
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      Affordable pricing
                    </li>
                  </ul>
                  <Link href="/services/telegram-ads">
                    <Button variant="outline" className="w-full" data-testid="button-learn-more-telegram">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-all duration-300 border-2 hover:border-green-500" data-testid="card-bot-solutions">
                <CardHeader>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                    <Bot className="h-6 w-6 text-green-600" />
                  </div>
                  <CardTitle>Bot Solutions</CardTitle>
                  <CardDescription>
                    Custom Telegram bot development for any use case
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-4">
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      Trading signal bots
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      Payment collection
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      Custom automation
                    </li>
                  </ul>
                  <Link href="/services/bot-solutions">
                    <Button variant="outline" className="w-full" data-testid="button-learn-more-bot">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>

            <div className="text-center mt-8">
              <p className="text-gray-600 mb-4">
                We also provide: Custom Landing Pages • Website Development • Software Development • AI Automation
              </p>
              <Link href="/services">
                <Button variant="link" className="text-blue-600" data-testid="button-view-all-services">
                  View All Services <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Why Choose MarketIQ?</h2>
              <p className="text-xl text-gray-600">Industry-leading expertise for Telegram channel growth</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">SEBI Compliance Experts</h3>
                <p className="text-gray-600">
                  Specialized knowledge in regulatory compliance for stock market channels
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">Fast Results</h3>
                <p className="text-gray-600">
                  See measurable growth in your channel within the first month
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">End-to-End Solutions</h3>
                <p className="text-gray-600">
                  From landing pages to custom bots - everything you need in one place
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600">
          <div className="container mx-auto text-center text-white">
            <Sparkles className="h-16 w-16 mx-auto mb-6" />
            <h2 className="text-4xl font-bold mb-4">Ready to Scale Your Telegram Channel?</h2>
            <p className="text-xl mb-8 opacity-90">
              Get a free consultation and custom marketing strategy for your channel
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100" data-testid="button-cta-consultation">
                  Contact Us
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
      <AuthDialog open={authDialogOpen} onOpenChange={setAuthDialogOpen} />
    </Layout>
  );
}
