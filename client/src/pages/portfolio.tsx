import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Users, Target, CheckCircle } from "lucide-react";
import { Link } from "wouter";

export default function PortfolioPage() {
  const caseStudies = [
    {
      title: "Stock Market Research Channel",
      category: "Facebook Ads + Google Ads",
      subscribers: "15,000+",
      growth: "300%",
      duration: "3 months",
      description: "SEBI registered research analyst channel focusing on equity research",
      results: [
        "Achieved E2 verification in 2 weeks",
        "Generated 15,000+ quality subscribers",
        "300% subscriber growth in 3 months",
        "Cost per subscriber reduced by 40%"
      ],
      tags: ["SEBI Compliant", "E2 Verified", "Stock Market"]
    },
    {
      title: "Crypto Trading Signals Channel",
      category: "Facebook Ads + Bot Solutions",
      subscribers: "25,000+",
      growth: "450%",
      duration: "4 months",
      description: "Cryptocurrency trading signals with automated bot for premium subscribers",
      results: [
        "Custom payment collection bot developed",
        "25,000+ active subscribers acquired",
        "450% growth in 4 months",
        "Automated subscription management"
      ],
      tags: ["Crypto", "Automation", "Premium"]
    },
    {
      title: "Forex Trading Academy",
      category: "Telegram Ads + Landing Pages",
      subscribers: "8,000+",
      growth: "200%",
      duration: "2 months",
      description: "Forex education channel with premium course offerings",
      results: [
        "High-converting landing pages created",
        "8,000+ targeted subscribers",
        "200% growth through Telegram ads",
        "30% conversion to premium courses"
      ],
      tags: ["Forex", "Education", "Landing Pages"]
    },
    {
      title: "Options Trading Channel",
      category: "Google Ads",
      subscribers: "12,000+",
      growth: "250%",
      duration: "3 months",
      description: "SEBI registered channel for options trading strategies",
      results: [
        "Compliant Google Ads campaign setup",
        "12,000+ quality subscribers",
        "250% subscriber growth",
        "Strong engagement metrics"
      ],
      tags: ["Options Trading", "SEBI", "Google Ads"]
    }
  ];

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
              <Link href="/portfolio" className="text-blue-600 font-semibold">Portfolio</Link>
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
          <h1 className="text-5xl font-bold mb-4">Success Stories</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Real results from real clients. See how we've helped Telegram channels achieve remarkable growth.
          </p>
        </div>
      </section>

      {/* Stats Overview */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-6">
            <Card className="text-center">
              <CardContent className="pt-6">
                <Users className="h-10 w-10 text-blue-600 mx-auto mb-2" />
                <div className="text-3xl font-bold text-blue-600 mb-1">500+</div>
                <div className="text-gray-600">Channels Served</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <TrendingUp className="h-10 w-10 text-green-600 mx-auto mb-2" />
                <div className="text-3xl font-bold text-green-600 mb-1">10M+</div>
                <div className="text-gray-600">Subscribers Reached</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <Target className="h-10 w-10 text-purple-600 mx-auto mb-2" />
                <div className="text-3xl font-bold text-purple-600 mb-1">95%</div>
                <div className="text-gray-600">Client Satisfaction</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <CheckCircle className="h-10 w-10 text-orange-600 mx-auto mb-2" />
                <div className="text-3xl font-bold text-orange-600 mb-1">300%</div>
                <div className="text-gray-600">Avg. Growth Rate</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Featured Case Studies</h2>
            <p className="text-xl text-gray-600">In-depth look at our most successful campaigns</p>
          </div>
          <div className="space-y-8">
            {caseStudies.map((study, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow" data-testid={`card-case-study-${index}`}>
                <CardHeader>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {study.tags.map((tag, i) => (
                      <Badge key={i} variant="secondary">{tag}</Badge>
                    ))}
                  </div>
                  <CardTitle className="text-2xl">{study.title}</CardTitle>
                  <CardDescription className="text-base">{study.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-4 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                    <div>
                      <div className="text-sm text-gray-600">Service</div>
                      <div className="font-semibold">{study.category}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Subscribers</div>
                      <div className="font-semibold text-blue-600">{study.subscribers}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Growth</div>
                      <div className="font-semibold text-green-600">{study.growth}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Duration</div>
                      <div className="font-semibold">{study.duration}</div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Key Results:</h4>
                    <ul className="space-y-2">
                      {study.results.map((result, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Client Testimonials</h2>
            <p className="text-xl text-gray-600">What our clients say about us</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="pt-6">
                <p className="text-gray-600 italic mb-4">
                  "MarketIQ helped us achieve E2 verification and grow our channel by 300% in just 3 months. 
                  Their expertise in SEBI compliance is unmatched."
                </p>
                <div className="font-semibold">- Stock Market Research Analyst</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <p className="text-gray-600 italic mb-4">
                  "The custom bot they developed automated our entire subscription process. 
                  We now handle 25,000+ subscribers without any manual work."
                </p>
                <div className="font-semibold">- Crypto Trading Channel Owner</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <p className="text-gray-600 italic mb-4">
                  "Professional service, great results, and excellent communication. 
                  They understand Telegram marketing better than anyone."
                </p>
                <div className="font-semibold">- Forex Education Provider</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Want Results Like These?</h2>
          <p className="text-xl text-gray-600 mb-8">Let's discuss how we can help grow your channel</p>
          <Link href="/contact">
            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600" data-testid="button-cta">
              Get Free Consultation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
