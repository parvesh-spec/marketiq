import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useState } from "react";
import { AuthDialog } from "@/components/auth-dialog";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { useAuth } from "@/hooks/use-auth";
import { User, Menu, X } from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [authDialogOpen, setAuthDialogOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Global Header */}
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
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-3">
              <Link href="/services">
                <Button 
                  variant="ghost"
                  className="text-gray-700 hover:text-blue-600 hover:bg-blue-50"
                  data-testid="button-services"
                >
                  Services
                </Button>
              </Link>
              {user ? (
                <Link href="/dashboard">
                  <Button 
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 flex items-center gap-2"
                    data-testid="button-dashboard"
                  >
                    <User className="h-4 w-4" />
                    <span>{user.username}</span>
                  </Button>
                </Link>
              ) : (
                <>
                  <Link href="/contact">
                    <Button 
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                      data-testid="button-get-started"
                    >
                      Get Started
                    </Button>
                  </Link>
                  <Button 
                    variant="outline"
                    className="border-blue-600 text-blue-600 hover:bg-blue-50"
                    onClick={() => setAuthDialogOpen(true)}
                    data-testid="button-login"
                  >
                    Login
                  </Button>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-gray-700 hover:text-blue-600"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
              <nav className="flex flex-col gap-2">
                <Link href="/services" onClick={() => setMobileMenuOpen(false)}>
                  <Button 
                    variant="ghost"
                    className="w-full text-gray-700 hover:text-blue-600 hover:bg-blue-50 justify-start"
                    data-testid="button-services-mobile"
                  >
                    Services
                  </Button>
                </Link>
                <div className="space-y-2">
                  {user ? (
                    <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                      <Button 
                        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 flex items-center justify-center gap-2"
                        data-testid="button-dashboard-mobile"
                      >
                        <User className="h-4 w-4" />
                        <span>{user.username}</span>
                      </Button>
                    </Link>
                  ) : (
                    <>
                      <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                        <Button 
                          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                          data-testid="button-get-started-mobile"
                        >
                          Get Started
                        </Button>
                      </Link>
                      <Button 
                        variant="outline"
                        className="w-full border-blue-600 text-blue-600 hover:bg-blue-50"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setAuthDialogOpen(true);
                        }}
                        data-testid="button-login-mobile"
                      >
                        Login
                      </Button>
                    </>
                  )}
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Global Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">M</span>
                </div>
                <span className="text-xl font-bold">MarketIQ</span>
              </div>
              <p className="text-gray-400 text-sm mb-2">
                Your Complete Marketing & Technology Partner
              </p>
              <p className="text-gray-500 text-xs">
                GLINETECH TECHNOLOGY PVT LTD<br />
                CIN: U62099HR2024PTC125308
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link href="/services" className="hover:text-white transition-colors" data-testid="link-footer-traffic">Website Traffic</Link></li>
                <li><Link href="/services" className="hover:text-white transition-colors" data-testid="link-footer-leads">Lead Generation</Link></li>
                <li><Link href="/services" className="hover:text-white transition-colors" data-testid="link-footer-webdev">Website Development</Link></li>
                <li><Link href="/services" className="hover:text-white transition-colors" data-testid="link-footer-crm">CRM & Automation</Link></li>
                <li><Link href="/services" className="hover:text-white transition-colors" data-testid="link-footer-seo">SEO Services</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link href="/privacy-policy" className="hover:text-white transition-colors" data-testid="link-footer-privacy">Privacy Policy</Link></li>
                <li><Link href="/terms-of-service" className="hover:text-white transition-colors" data-testid="link-footer-terms">Terms of Service</Link></li>
                <li><Link href="/refund-policy" className="hover:text-white transition-colors" data-testid="link-footer-refund">Refund Policy</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors" data-testid="link-footer-contact">Contact Us</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Connect</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <a href="mailto:support@marketiq.click" className="hover:text-white transition-colors" data-testid="link-footer-email">
                    support@marketiq.click
                  </a>
                </li>
                <li>
                  <a href="tel:+917056636354" className="hover:text-white transition-colors" data-testid="link-footer-phone">
                    +91 70566 36354
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/917056636354" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" data-testid="link-footer-whatsapp">
                    WhatsApp
                  </a>
                </li>
              </ul>
              <div className="mt-4 text-gray-500 text-xs">
                <p>454, SURYA VIHAR PART 2,</p>
                <p>Amarnagar, Faridabad- 121003,</p>
                <p>Haryana, India</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2024 MarketIQ (GLINETECH TECHNOLOGY PVT LTD). All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Global Auth Dialog */}
      <AuthDialog open={authDialogOpen} onOpenChange={setAuthDialogOpen} />
      
      {/* Floating WhatsApp Button */}
      <WhatsAppButton />
    </div>
  );
}
