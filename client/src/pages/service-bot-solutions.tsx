import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Bot, Code, Zap, Globe, BarChart, MessageSquare, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import botDevImage from "../assets/images/Bot_and_website_development_8fdcd2c4.png";

export default function BotSolutionsPage() {
  const solutions = [
    {
      icon: "📊",
      name: "Trading Signal Bots",
      description: "Automated signal delivery with real-time alerts and analysis"
    },
    {
      icon: "💳",
      name: "Payment Collection Bots",
      description: "Automated subscription payments and renewals"
    },
    {
      icon: "👥",
      name: "Subscription Management",
      description: "Manage premium members and access control"
    },
    {
      icon: "📈",
      name: "Analytics Bots",
      description: "Track engagement, growth, and user behavior"
    },
    {
      icon: "🤖",
      name: "Customer Support Bots",
      description: "Automated responses and FAQ handling"
    },
    {
      icon: "🌐",
      name: "Landing Pages & Websites",
      description: "Professional websites and landing pages for your business"
    },
    {
      icon: "🎯",
      name: "E-commerce Websites",
      description: "Complete online stores with payment integration"
    },
    {
      icon: "⚡",
      name: "Custom Automation",
      description: "Any workflow automation you can imagine"
    }
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
        {/* Hero */}
        <section className="py-20 px-4 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left">
              <h1 className="text-5xl font-bold mb-4">Telegram Bot & Website Development</h1>
              <p className="text-xl opacity-90 mb-8">
                Custom Telegram bots and professional websites tailored to your exact needs
              </p>
              <Link href="/contact">
                <Button size="lg" variant="secondary" className="bg-white text-green-600 hover:bg-gray-100" data-testid="button-hero-cta">
                  Get Your Solution Built
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
            <div className="flex justify-center">
              <div className="w-full max-w-md aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src={botDevImage} 
                  alt="Bot and Website Development" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
        </section>

        {/* What We Build */}
        <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Solutions We Build</h2>
            <p className="text-xl text-gray-600">From Telegram bots to full websites and everything in between</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {solutions.map((solution, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow" data-testid={`card-solution-${index}`}>
                <CardHeader>
                  <div className="text-4xl mb-2">{solution.icon}</div>
                  <CardTitle className="text-lg">{solution.name}</CardTitle>
                  <CardDescription>{solution.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
        </section>

        {/* Services Split */}
        <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-2 border-green-200">
              <CardHeader className="bg-gradient-to-r from-green-50 to-green-100">
                <MessageSquare className="h-12 w-12 text-green-600 mb-4" />
                <CardTitle className="text-2xl">Telegram Bot Development</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-gray-700 mb-6">
                  Automate your Telegram channel with custom-built bots that handle everything from payments 
                  to customer support.
                </p>
                <h4 className="font-bold mb-3">Perfect For:</h4>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Trading signal automation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Subscription & payment management</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Customer support automation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Content delivery systems</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Analytics and reporting</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 border-blue-200">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100">
                <Globe className="h-12 w-12 text-blue-600 mb-4" />
                <CardTitle className="text-2xl">Website Development</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-gray-700 mb-6">
                  Professional websites and landing pages that convert visitors into customers. Built with 
                  modern technology and best practices.
                </p>
                <h4 className="font-bold mb-3">Perfect For:</h4>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                    <span>Landing pages for ads</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                    <span>Business websites</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                    <span>E-commerce stores</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                    <span>Course selling platforms</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                    <span>Portfolio and showcase sites</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
        </section>

        {/* Features */}
        <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Why Choose Our Development Services?</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <Code className="h-8 w-8 text-blue-600 mb-2" />
                <CardTitle>Custom Built</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Every solution is built from scratch to match your exact requirements and workflows
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Zap className="h-8 w-8 text-yellow-600 mb-2" />
                <CardTitle>Fast & Reliable</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Optimized for speed and reliability with 99.9% uptime guarantee
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <BarChart className="h-8 w-8 text-green-600 mb-2" />
                <CardTitle>Scalable</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Built to handle growth - from hundreds to millions of users
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
        </section>

        {/* Popular Use Cases */}
        <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Popular Use Cases</h2>
            <p className="text-xl text-gray-600">Real-world applications of our custom solutions</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Trading Channel with Website</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Telegram bot for automated signal delivery</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Landing page for subscriber acquisition</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Payment integration for subscriptions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Performance tracking dashboard</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Course Selling Platform</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Website with course catalog and checkout</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Telegram bot for content delivery</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Automated enrollment and access control</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Student support automation</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
        </section>

        {/* Process */}
        <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Development Process</h2>
            <p className="text-xl text-gray-600">From idea to deployment in 4 simple steps</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-xl font-bold text-green-600">1</span>
                </div>
                <h3 className="font-bold mb-2">Requirements</h3>
                <p className="text-gray-600">
                  Discuss your needs and plan the solution features
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-xl font-bold text-green-600">2</span>
                </div>
                <h3 className="font-bold mb-2">Development</h3>
                <p className="text-gray-600">
                  Build and test with regular updates
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-xl font-bold text-green-600">3</span>
                </div>
                <h3 className="font-bold mb-2">Testing</h3>
                <p className="text-gray-600">
                  Thorough testing in your environment
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-xl font-bold text-green-600">4</span>
                </div>
                <h3 className="font-bold mb-2">Deployment</h3>
                <p className="text-gray-600">
                  Launch and provide ongoing support
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
        </section>

        {/* Pricing */}
        <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Custom Pricing</h2>
            <p className="text-xl text-gray-600">Every project is unique - pricing tailored to your specific requirements</p>
          </div>
          <Card className="p-8 bg-gradient-to-br from-green-50 to-blue-50 border-2 border-green-200">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4">Quote-Based Pricing</h3>
                <p className="text-gray-600 mb-6">
                  <strong>All projects are custom-priced</strong> based on your specific needs, complexity, features, 
                  and integrations. We'll provide a detailed quote after understanding your requirements.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Simple bots from ₹10,000</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Landing pages from ₹15,000</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Advanced bots from ₹25,000</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Full websites from ₹30,000</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Enterprise solutions from ₹50,000+</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>3 months support included</span>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <div className="text-4xl font-bold text-green-600 mb-2">Custom Quote</div>
                <p className="text-gray-600 mb-6">Based on your specific requirements</p>
                <Link href="/contact">
                  <Button className="w-full bg-gradient-to-r from-green-600 to-blue-600" size="lg" data-testid="button-get-quote">
                    Get Custom Quote
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-4 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Build Your Solution?</h2>
          <p className="text-xl opacity-90 mb-8">
            Let's discuss your requirements and bring your ideas to life
          </p>
          <Link href="/contact">
            <Button size="lg" variant="secondary" className="bg-white text-green-600 hover:bg-gray-100" data-testid="button-cta">
              Start Your Project
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
        </section>
      </div>
    </Layout>
  );
}
