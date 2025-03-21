import { LandingPageTemplateProps } from "./types";
import { formatIndianNumber } from "@/lib/utils";
import { Link } from "wouter";
import { FaPassport, FaPlane, FaGlobe, FaUsers, FaWhatsapp } from "react-icons/fa";

export function VisaAgencyTemplate({
  channel,
  onTelegramClick, // We'll repurpose this for WhatsApp
}: LandingPageTemplateProps) {
  // Format WhatsApp link with channel invite link
  // We expect the invite_link to be in the format: "phone_number" (just the numbers)
  // If it contains "t.me", we'll use a default WhatsApp business number
  const getWhatsAppLink = () => {
    let phoneNumber = channel.invite_link;
    
    // If it's a telegram link, use a default WhatsApp business number
    if (phoneNumber.includes("t.me")) {
      // Using a placeholder number - this should be replaced with the actual agency number
      phoneNumber = "919876543210"; 
    }
    
    // Remove any non-numeric characters
    phoneNumber = phoneNumber.replace(/\D/g, '');
    
    // If it doesn't start with country code, add Indian country code
    if (!phoneNumber.startsWith("91") && phoneNumber.length === 10) {
      phoneNumber = "91" + phoneNumber;
    }
    
    return `https://wa.me/${phoneNumber}?text=Hello!%20I'm%20interested%20in%20visa%20services%20for%20international%20travel.`;
  };
  
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Professional header with visa theme */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <img
                src={channel.logo}
                alt={channel.name}
                className="h-10 w-10 rounded-full mr-3"
              />
              <span className="font-bold text-xl text-slate-900">{channel.name}</span>
            </div>
            <nav className="flex items-center gap-6">
              <a
                href="#services"
                className="text-sm text-slate-600 hover:text-slate-900 transition-colors hidden md:block"
              >
                Services
              </a>
              <a
                href="#countries"
                className="text-sm text-slate-600 hover:text-slate-900 transition-colors hidden md:block"
              >
                Countries
              </a>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-white bg-green-600 hover:bg-green-700 px-4 py-2 rounded flex items-center"
              >
                <FaWhatsapp className="mr-2" /> Contact Now
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero section */}
      <section className="py-16 lg:py-24 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content */}
            <div className="space-y-8">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 border border-blue-100">
                <span className="flex h-2 w-2 rounded-full bg-blue-600 mr-2"></span>
                <span className="text-sm font-medium text-blue-900">
                  Trusted Visa Agency
                </span>
              </div>

              <div>
                <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight">
                  Your Gateway to Global Opportunities
                </h1>
                <p className="mt-4 text-xl text-slate-600">
                  {channel.nickname ? `${channel.nickname} - ` : ""}
                  Professional Visa Consultation & Immigration Services
                </p>
              </div>

              <div className="flex items-center gap-3 text-slate-700">
                <FaUsers className="w-5 h-5 text-blue-600" />
                <span className="text-lg font-medium">
                  Served over {formatIndianNumber(channel.subscribers)} clients
                </span>
              </div>

              <p className="text-lg text-slate-600 leading-relaxed">
                {channel.description || "We provide expert guidance for visa application process for study, work, travel, and immigration. Our experienced consultants ensure a smooth and hassle-free experience."}
              </p>

              <div className="space-y-6">
                <div id="countdown" className="text-xl font-semibold text-red-600">
                  Special consultation offer ends in 10s
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href={getWhatsAppLink()}
                    onClick={onTelegramClick} // Reusing the existing tracking
                    className="inline-flex items-center justify-center bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition shadow-lg shadow-green-100"
                    rel="noopener noreferrer"
                  >
                    <FaWhatsapp className="mr-2 h-5 w-5" />
                    WhatsApp Consultation
                  </a>
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-slate-100 rounded-2xl transform rotate-6"></div>
              <div className="relative bg-white rounded-2xl p-8 shadow-xl">
                <img
                  src={channel.logo}
                  alt={channel.name}
                  className="w-full h-auto rounded-xl shadow-lg"
                  loading="eager"
                  decoding="async"
                />
                <div className="mt-8 p-6 bg-slate-50 rounded-lg border border-slate-100">
                  <h3 className="font-semibold text-slate-900">
                    Our Expertise
                  </h3>
                  <ul className="mt-4 space-y-4">
                    <li className="flex items-center gap-3">
                      <FaPassport className="text-blue-600 h-5 w-5" />
                      <span className="text-slate-700">Visa Processing</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <FaPlane className="text-blue-600 h-5 w-5" />
                      <span className="text-slate-700">Immigration Consultancy</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <FaGlobe className="text-blue-600 h-5 w-5" />
                      <span className="text-slate-700">International Education</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Our Visa Services</h2>
            <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
              We offer comprehensive visa and immigration services tailored to your needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-50 rounded-lg p-8 border border-slate-100 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <FaPassport className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">Student Visas</h3>
              <p className="text-slate-600">
                Comprehensive guidance for students seeking education abroad with university selection assistance.
              </p>
            </div>

            <div className="bg-slate-50 rounded-lg p-8 border border-slate-100 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <FaPlane className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">Work Visas</h3>
              <p className="text-slate-600">
                Expert support for professionals looking to work abroad with employer documentation.
              </p>
            </div>

            <div className="bg-slate-50 rounded-lg p-8 border border-slate-100 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <FaGlobe className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">Tourist Visas</h3>
              <p className="text-slate-600">
                Hassle-free travel visa processing for individuals and families planning international trips.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Countries Section */}
      <section id="countries" className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Popular Destinations</h2>
            <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
              We specialize in visa services for these top international destinations
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {["USA", "Canada", "UK", "Australia", "New Zealand", "Germany", "France", "Singapore", "Dubai", "Japan", "South Korea", "Ireland"].map((country) => (
              <div key={country} className="bg-white rounded-lg p-4 text-center border border-slate-100 hover:shadow-md transition">
                <h3 className="font-medium text-slate-900">{country}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">
            Start Your Visa Application Today
          </h2>
          <p className="text-lg text-slate-600 mb-8 max-w-3xl mx-auto">
            Our visa experts are ready to guide you through every step of the process. Contact us now for a free consultation.
          </p>
          <a
            href={getWhatsAppLink()}
            onClick={onTelegramClick}
            className="inline-flex items-center justify-center bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition shadow-lg shadow-green-100"
            rel="noopener noreferrer"
          >
            <FaWhatsapp className="mr-2 h-5 w-5" />
            WhatsApp Consultation
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">{channel.name}</h2>
            <p className="text-slate-300 mb-8 max-w-3xl mx-auto">
              Your trusted partner in international visa and immigration services
            </p>
            <div className="flex justify-center space-x-4 mb-8">
              {/* Social media links would go here */}
            </div>
            <p className="text-sm text-slate-400">
              © {new Date().getFullYear()} {channel.name}. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}