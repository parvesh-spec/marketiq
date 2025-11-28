import { Link } from "wouter";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft, Search, Phone, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";
import { FloatingShapes } from "@/components/animated-background";

export default function NotFound() {
  return (
    <Layout>
      <div className="min-h-screen bg-white overflow-hidden">
        <section className="relative py-20 md:py-32 px-4 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-black" />
          <FloatingShapes />
          
          <div className="container mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl mx-auto text-center"
            >
              <motion.div 
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-[150px] md:text-[200px] font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent leading-none"
              >
                404
              </motion.div>
              
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Page Not Found
              </h1>
              
              <p className="text-lg text-gray-300 mb-8">
                Sorry, the page you're looking for doesn't exist or has been moved.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4 mb-12">
                <Link href="/">
                  <Button 
                    size="lg" 
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
                    data-testid="button-go-home"
                  >
                    <Home className="mr-2 h-5 w-5" />
                    Go to Home
                  </Button>
                </Link>
                
                <Button 
                  size="lg" 
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10"
                  onClick={() => window.history.back()}
                  data-testid="button-go-back"
                >
                  <ArrowLeft className="mr-2 h-5 w-5" />
                  Go Back
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
        
        <section className="py-16 px-4 bg-gray-50">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold text-center mb-8 text-gray-900">
              Here are some helpful links
            </h2>
            
            <div className="grid md:grid-cols-3 gap-6">
              <Link href="/services">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                  data-testid="link-services"
                >
                  <Search className="h-10 w-10 text-purple-600 mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Our Services</h3>
                  <p className="text-gray-600 text-sm">
                    Explore our digital marketing and tech solutions
                  </p>
                </motion.div>
              </Link>
              
              <Link href="/contact">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                  data-testid="link-contact"
                >
                  <Phone className="h-10 w-10 text-blue-600 mb-4" />
                  <h3 className="font-semibold text-lg mb-2">Contact Us</h3>
                  <p className="text-gray-600 text-sm">
                    Get in touch with our team for help
                  </p>
                </motion.div>
              </Link>
              
              <a 
                href="https://wa.me/918800891080" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                  data-testid="link-whatsapp"
                >
                  <MessageSquare className="h-10 w-10 text-green-600 mb-4" />
                  <h3 className="font-semibold text-lg mb-2">WhatsApp Support</h3>
                  <p className="text-gray-600 text-sm">
                    Chat with us directly on WhatsApp
                  </p>
                </motion.div>
              </a>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
