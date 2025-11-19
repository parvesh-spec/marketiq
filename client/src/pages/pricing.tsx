import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, ArrowRight, Sparkles } from "lucide-react";
import { Link } from "wouter";

export default function PricingPage() {
  const packages = [
    {
      name: "Starter",
      price: "₹15,000",
      period: "/month",
      description: "Perfect for new channels getting started",
      features: [
        "Facebook Ads campaign setup",
        "Basic pixel integration",
        "Monthly reporting",
        "Up to 5,000 subscribers/month",
        "Email support"
      ],
      cta: "Get Started",
      popular: false
    },
    {
      name: "Professional",
      price: "₹30,000",
      period: "/month",
      description: "For established channels looking to scale",
      features: [
        "Facebook + Google Ads campaigns",
        "Advanced pixel tracking",
        "E2 verification support",
        "Up to 15,000 subscribers/month",
        "Weekly reporting",
        "WhatsApp support",
        "Custom landing page"
      ],
      cta: "Get Started",
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "Complete solution for serious businesses",
      features: [
        "All advertising platforms",
        "SEBI compliance management",
        "Custom bot development",
        "Unlimited subscribers",
        "Daily reporting",
        "Dedicated account manager",
        "Custom landing pages",
        "AI automation solutions"
      ],
      cta: "Contact Us",
      popular: false
    }
  ];

  const individualServices = [
    {
      name: "Facebook Ads Management",
      price: "₹15,000",
      period: "/month",
      description: "Professional Facebook advertising campaigns"
    },
    {
      name: "Google Ads (SEBI Compliant)",
      price: "₹20,000",
      period: "/month",
      description: "Compliant Google Ads with E2 verification"
    },
    {
      name: "Telegram Ads",
      price: "₹5,000",
      period: "/campaign",
      description: "Native Telegram advertising"
    },
    {
      name: "Custom Telegram Bot",
      price: "₹10,000",
      period: "one-time",
      description: "Tailored bot development"
    },
    {
      name: "Landing Page Design",
      price: "₹5,000",
      period: "one-time",
      description: "High-converting landing page"
    },
    {
      name: "Website Development",
      price: "₹25,000+",
      period: "project",
      description: "Full website development"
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
              <Link href="/pricing" className="text-blue-600 font-semibold">Pricing</Link>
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
          <h1 className="text-5xl font-bold mb-4">Simple, Transparent Pricing</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Choose the perfect plan for your channel's growth
          </p>
        </div>
      </section>

      {/* Monthly Packages */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Monthly Packages</h2>
            <p className="text-xl text-gray-600">All-inclusive plans for consistent growth</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <Card 
                key={index} 
                className={`relative ${pkg.popular ? 'border-2 border-blue-500 shadow-xl' : ''}`}
                data-testid={`card-package-${pkg.name.toLowerCase()}`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-blue-600">
                      <Sparkles className="h-3 w-3 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-2xl">{pkg.name}</CardTitle>
                  <CardDescription>{pkg.description}</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">{pkg.price}</span>
                    <span className="text-gray-600">{pkg.period}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact">
                    <Button 
                      className={`w-full ${pkg.popular ? 'bg-gradient-to-r from-blue-600 to-purple-600' : ''}`}
                      variant={pkg.popular ? "default" : "outline"}
                      data-testid={`button-${pkg.name.toLowerCase()}`}
                    >
                      {pkg.cta}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Individual Services */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Individual Services</h2>
            <p className="text-xl text-gray-600">Pick what you need, when you need it</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {individualServices.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow" data-testid={`card-service-${index}`}>
                <CardHeader>
                  <CardTitle className="text-lg">{service.name}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <span className="text-2xl font-bold text-blue-600">{service.price}</span>
                    <span className="text-gray-600 ml-1">{service.period}</span>
                  </div>
                  <Link href="/contact">
                    <Button variant="outline" className="w-full" data-testid={`button-service-${index}`}>
                      Get Quote
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Pricing FAQs</h2>
          </div>
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>What's included in the monthly packages?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  All monthly packages include campaign setup, management, optimization, and regular reporting. 
                  Higher tiers include additional platforms, features, and support levels.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Can I combine services?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Absolutely! You can combine any of our individual services or upgrade to a package that 
                  includes everything you need. Contact us for a custom quote.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Do you offer discounts for long-term contracts?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Yes! We offer discounts for 6-month and 12-month commitments. Contact us to discuss 
                  long-term pricing options.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>What if I need something custom?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  We offer fully customized solutions for unique requirements. Choose the Enterprise plan 
                  or contact us to discuss your specific needs.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl opacity-90 mb-8">
            Book a free consultation to find the perfect plan for your channel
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
  );
}
