import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Users, Award, Target, Shield, Zap } from "lucide-react";
import { Link } from "wouter";

export default function AboutPage() {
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
              <Link href="/services" className="text-gray-700 hover:text-blue-600 transition-colors">Services</Link>
              <Link href="/about" className="text-blue-600 font-semibold">About</Link>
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

      {/* CTA */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Grow Your Channel?</h2>
          <p className="text-xl text-gray-600 mb-8">Let's discuss how we can help you achieve your goals</p>
          <Link href="/contact">
            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600" data-testid="button-cta">
              Get In Touch
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
