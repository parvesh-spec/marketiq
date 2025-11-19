import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Globe, Shield, FileCheck, TrendingUp, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function GoogleAdsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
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
      <section className="py-20 px-4 bg-gradient-to-r from-purple-600 to-purple-700 text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="flex gap-2 justify-center mb-4">
            <Badge className="bg-white/20">SEBI Compliant</Badge>
            <Badge className="bg-white/20">E2 Verified</Badge>
          </div>
          <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Globe className="h-10 w-10" />
          </div>
          <h1 className="text-5xl font-bold mb-4">Google Ads for SEBI Registered Analysts</h1>
          <p className="text-xl opacity-90 mb-8">
            Compliant Google advertising campaigns with E2 verification support for research analysts
          </p>
          <Link href="/contact">
            <Button size="lg" variant="secondary" className="bg-white text-purple-600 hover:bg-gray-100" data-testid="button-hero-cta">
              Get Started Today
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* SEBI Compliance Section */}
      <section className="py-20 px-4 bg-yellow-50 border-y border-yellow-200">
        <div className="container mx-auto max-w-4xl text-center">
          <Shield className="h-16 w-16 text-yellow-600 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4">SEBI Compliance Specialists</h2>
          <p className="text-lg text-gray-700">
            We understand the unique requirements for SEBI registered research analysts advertising on Google. 
            Our team ensures your campaigns are fully compliant with all SEBI guidelines and Google's policies.
          </p>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Comprehensive Google Ads Management</h2>
            <p className="text-xl text-gray-600">Everything you need for compliant, effective Google advertising</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <FileCheck className="h-8 w-8 text-purple-600 mb-2" />
                <CardTitle>E2 Verification</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Complete assistance with Google's E2 advertiser verification process
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Shield className="h-8 w-8 text-green-600 mb-2" />
                <CardTitle>SEBI Compliance</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Ensure all ads meet SEBI requirements for research analyst advertising
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <TrendingUp className="h-8 w-8 text-blue-600 mb-2" />
                <CardTitle>Campaign Setup</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Professional Search and Display campaign creation and optimization
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* E2 Verification Process */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">E2 Verification Process</h2>
            <p className="text-xl text-gray-600">We handle the complex verification process for you</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-xl font-bold text-purple-600">1</span>
                </div>
                <h3 className="font-bold mb-2">Document Preparation</h3>
                <p className="text-gray-600">
                  We help you prepare all required documents including SEBI registration certificate
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-xl font-bold text-purple-600">2</span>
                </div>
                <h3 className="font-bold mb-2">Application Submission</h3>
                <p className="text-gray-600">
                  Submit verification application with proper documentation to Google
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-xl font-bold text-purple-600">3</span>
                </div>
                <h3 className="font-bold mb-2">Approval & Launch</h3>
                <p className="text-gray-600">
                  Get verified and launch compliant ad campaigns (typically 7-14 days)
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Google Ads */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Why Google Ads for Research Analysts?</h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">High Intent Traffic</div>
                    <div className="text-gray-600">Reach investors actively searching for research and analysis</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">Keyword Targeting</div>
                    <div className="text-gray-600">Target specific stock names, sectors, and investment terms</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">Quality Subscribers</div>
                    <div className="text-gray-600">Get subscribers who are genuinely interested in your research</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">Measurable ROI</div>
                    <div className="text-gray-600">Track every conversion and optimize for best performance</div>
                  </div>
                </li>
              </ul>
            </div>
            <Card className="p-8 bg-gradient-to-br from-purple-50 to-blue-50">
              <h3 className="text-2xl font-bold mb-4">Package Includes:</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  E2 verification assistance
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  SEBI compliance review
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Keyword research & selection
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Ad copy creation
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Landing page optimization
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Continuous optimization
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Monthly performance reports
                </li>
              </ul>
              <div className="mt-6 pt-6 border-t">
                <div className="text-3xl font-bold text-purple-600 mb-2">Starting at ₹20,000/month</div>
                <Link href="/contact">
                  <Button className="w-full bg-gradient-to-r from-purple-600 to-blue-600" data-testid="button-get-quote">
                    Get a Custom Quote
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
          <h2 className="text-4xl font-bold mb-4">Ready to Get E2 Verified?</h2>
          <p className="text-xl opacity-90 mb-8">
            Let's set up compliant Google Ads campaigns for your research channel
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
  );
}
