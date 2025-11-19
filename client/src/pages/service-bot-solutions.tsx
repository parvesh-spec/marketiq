import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Bot, Code, Zap, CreditCard, BarChart, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function BotSolutionsPage() {
  const botTypes = [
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
      icon: "⚡",
      name: "Custom Automation",
      description: "Any workflow automation you can imagine"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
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
      <section className="py-20 px-4 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Bot className="h-10 w-10" />
          </div>
          <h1 className="text-5xl font-bold mb-4">Custom Telegram Bot Development</h1>
          <p className="text-xl opacity-90 mb-8">
            Automate your Telegram channel with custom-built bots tailored to your exact needs
          </p>
          <Link href="/contact">
            <Button size="lg" variant="secondary" className="bg-white text-green-600 hover:bg-gray-100" data-testid="button-hero-cta">
              Get Your Bot Built
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Bot Types */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Bot Solutions We Build</h2>
            <p className="text-xl text-gray-600">From simple automation to complex workflows</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {botTypes.map((bot, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow" data-testid={`card-bot-${index}`}>
                <CardHeader>
                  <div className="text-4xl mb-2">{bot.icon}</div>
                  <CardTitle>{bot.name}</CardTitle>
                  <CardDescription>{bot.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Why Choose Our Bots?</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <Code className="h-8 w-8 text-blue-600 mb-2" />
                <CardTitle>Custom Built</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Every bot is built from scratch to match your exact requirements and workflows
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
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Popular Use Cases</h2>
            <p className="text-xl text-gray-600">Real-world applications of our custom bots</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Trading Channel Automation</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Automated signal delivery with entry/exit alerts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Premium member verification and access control</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Performance tracking and reporting</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Subscription Management</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Automated payment collection via Razorpay/Stripe</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Renewal reminders and expired user handling</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>Invoice generation and receipt delivery</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 px-4 bg-gray-50">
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
                  Discuss your needs and plan the bot features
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
                  Build and test the bot with regular updates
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
                  Thorough testing in your channel environment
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
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <Card className="p-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-4">Flexible Pricing</h2>
                <p className="text-gray-600 mb-6">
                  Pricing depends on bot complexity and features. Most bots range from ₹10,000 to ₹50,000.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Simple bots from ₹10,000</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Advanced bots from ₹25,000</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Enterprise solutions from ₹50,000</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Free hosting for first year</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>3 months free support included</span>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-blue-50 p-6 rounded-lg">
                <div className="text-4xl font-bold text-green-600 mb-2">Starting at ₹10,000</div>
                <p className="text-gray-600 mb-6">Custom quote based on your requirements</p>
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
          <h2 className="text-4xl font-bold mb-4">Ready to Automate Your Channel?</h2>
          <p className="text-xl opacity-90 mb-8">
            Let's discuss your bot requirements and bring your ideas to life
          </p>
          <Link href="/contact">
            <Button size="lg" variant="secondary" className="bg-white text-green-600 hover:bg-gray-100" data-testid="button-cta">
              Start Your Bot Project
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
