import { Layout } from "@/components/layout";
import { motion } from "framer-motion";

export default function TermsOfServicePage() {
  return (
    <Layout>
      <div className="bg-white min-h-screen">
        {/* Header */}
        <section className="relative py-16 px-4 bg-gradient-to-br from-purple-900 via-blue-900 to-black">
          <div className="container mx-auto max-w-4xl relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Terms of Service</h1>
              <p className="text-gray-300">Last Updated: November 25, 2024</p>
            </motion.div>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="prose prose-lg max-w-none"
            >
              {/* Company Info */}
              <div className="bg-gray-50 p-6 rounded-xl mb-8 border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Company Information</h3>
                <p className="text-gray-700 mb-1"><strong>Legal Entity:</strong> GLINETECH TECHNOLOGY PRIVATE LIMITED</p>
                <p className="text-gray-700 mb-1"><strong>CIN:</strong> U62099HR2024PTC125308</p>
                <p className="text-gray-700 mb-1"><strong>Registered Address:</strong> 454, SURYA VIHAR PART 2, Amarnagar (Faridabad), Faridabad, Faridabad- 121003, Haryana, India</p>
                <p className="text-gray-700 mb-1"><strong>Email:</strong> support@marketiq.click</p>
                <p className="text-gray-700"><strong>Phone:</strong> +91 70427 40180</p>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Acceptance of Terms</h2>
              <p className="text-gray-700 mb-4">
                Welcome to MarketIQ, a brand operated by GLINETECH TECHNOLOGY PRIVATE LIMITED. By accessing our website (marketiq.click), 
                using our services, or engaging with us in any manner, you acknowledge that you have read, understood, and agree to be bound 
                by these Terms of Service ("Terms").
              </p>
              <p className="text-gray-700 mb-4">
                If you are entering into these Terms on behalf of a company or other legal entity, you represent that you have the authority 
                to bind such entity to these Terms. If you do not have such authority or if you do not agree with these Terms, you must not 
                accept these Terms and may not use our services.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. Definitions</h2>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li><strong>"Company," "we," "us," "our"</strong> refers to GLINETECH TECHNOLOGY PRIVATE LIMITED</li>
                <li><strong>"Client," "you," "your"</strong> refers to the individual or entity using our services</li>
                <li><strong>"Services"</strong> refers to all marketing, technology, and consulting services provided by us</li>
                <li><strong>"Platform"</strong> refers to our website, tools, and applications</li>
                <li><strong>"Content"</strong> refers to any text, images, videos, or other materials</li>
                <li><strong>"Agreement"</strong> refers to these Terms along with any service-specific agreements</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Services Offered</h2>
              <p className="text-gray-700 mb-4">We provide the following services:</p>
              
              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">3.1 Digital Marketing Services</h3>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li><strong>Website Traffic Generation:</strong> Google Ads, Meta Ads (Facebook & Instagram), and other paid advertising campaigns</li>
                <li><strong>Lead Generation:</strong> Targeted campaigns for business lead acquisition</li>
                <li><strong>SEO Services:</strong> Search engine optimization, content strategy, and organic growth</li>
                <li><strong>Performance Marketing:</strong> ROI-focused advertising campaigns with detailed analytics</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">3.2 Technology Services</h3>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li><strong>Website Development:</strong> Custom websites, landing pages, e-commerce platforms, and admin dashboards</li>
                <li><strong>CRM & Automation:</strong> Custom CRM software, workflow automation, and business process optimization</li>
                <li><strong>Bot Development:</strong> Telegram bots, chatbots, and automated communication systems</li>
                <li><strong>API & Integration:</strong> Custom API development and third-party service integrations</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. Client Responsibilities</h2>
              <p className="text-gray-700 mb-4">As a client, you agree to:</p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Provide accurate, complete, and current information necessary for service delivery</li>
                <li>Maintain the confidentiality of your account credentials</li>
                <li>Promptly notify us of any unauthorized use of your account</li>
                <li>Ensure all content you provide complies with applicable laws and regulations</li>
                <li>Grant necessary access to advertising accounts, websites, or systems required for service delivery</li>
                <li>Respond to our communications and requests in a timely manner</li>
                <li>Make payments as agreed in the service agreement or invoice</li>
                <li>Not engage in any activity that could harm our reputation or business interests</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">5. Payment Terms</h2>
              
              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">5.1 Pricing</h3>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>All prices are quoted in Indian Rupees (INR) unless otherwise specified</li>
                <li>Prices are exclusive of applicable taxes (GST at 18%) unless stated otherwise</li>
                <li>We reserve the right to modify pricing with 30 days advance notice</li>
                <li>Custom projects will be quoted based on scope and requirements</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">5.2 Payment Methods</h3>
              <p className="text-gray-700 mb-4">We accept the following payment methods:</p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Bank transfer (NEFT/RTGS/IMPS)</li>
                <li>UPI payments</li>
                <li>Credit/Debit cards (via secure payment gateway)</li>
                <li>International payments (Wire transfer, PayPal)</li>
                <li>Cryptocurrency (USDT, TON) for select services</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">5.3 Payment Schedule</h3>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li><strong>One-time Services:</strong> 50% advance payment, 50% upon completion</li>
                <li><strong>Monthly Retainers:</strong> Payment due before the start of each billing cycle</li>
                <li><strong>Ad Spend:</strong> Must be funded in advance or as per agreed terms</li>
                <li><strong>Custom Projects:</strong> As per milestone-based payment schedule in the project agreement</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">5.4 Late Payments</h3>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Payments not received within 7 days of the due date are considered late</li>
                <li>Late payments may incur an interest charge of 2% per month</li>
                <li>We reserve the right to suspend services for accounts with overdue payments</li>
                <li>Persistent non-payment may result in service termination and legal action</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">6. Intellectual Property Rights</h2>
              
              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">6.1 Our Intellectual Property</h3>
              <p className="text-gray-700 mb-4">
                All proprietary tools, methodologies, processes, and materials developed by us remain our exclusive property. 
                This includes but is not limited to:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Our website design, code, and content</li>
                <li>Proprietary software and tools</li>
                <li>Marketing strategies and frameworks</li>
                <li>Training materials and documentation</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">6.2 Client's Intellectual Property</h3>
              <p className="text-gray-700 mb-4">
                Upon full payment, you retain ownership of:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Custom websites and applications developed specifically for you</li>
                <li>Custom content created for your campaigns</li>
                <li>Your brand assets and materials</li>
                <li>Data generated from your campaigns (subject to platform policies)</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">6.3 License Grant</h3>
              <p className="text-gray-700 mb-4">
                You grant us a non-exclusive, royalty-free license to use your brand assets, content, and materials solely 
                for the purpose of providing the agreed services.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">7. Confidentiality</h2>
              <p className="text-gray-700 mb-4">
                Both parties agree to maintain the confidentiality of all proprietary and confidential information shared during 
                the course of the engagement. This includes:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Business strategies and plans</li>
                <li>Financial information and pricing</li>
                <li>Customer data and lists</li>
                <li>Technical specifications and code</li>
                <li>Marketing campaign details and performance data</li>
              </ul>
              <p className="text-gray-700 mb-4">
                Confidentiality obligations survive the termination of services for a period of 3 years.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">8. Service Level and Deliverables</h2>
              
              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">8.1 Delivery Timelines</h3>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>All timelines are estimates and may vary based on project complexity</li>
                <li>Delays caused by client (late feedback, missing content) extend deadlines proportionally</li>
                <li>We will communicate any anticipated delays promptly</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">8.2 Revisions</h3>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Number of revision rounds as specified in the service agreement</li>
                <li>Additional revisions beyond the agreed scope will be charged separately</li>
                <li>Major scope changes require a change order with revised pricing</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">8.3 Approval Process</h3>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Deliverables require client approval before going live</li>
                <li>Approval is deemed given if no response is received within 5 business days</li>
                <li>Post-approval changes are considered new scope</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">9. Limitation of Liability</h2>
              <p className="text-gray-700 mb-4">
                To the maximum extent permitted by applicable law:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Our total liability for any claim shall not exceed the fees paid by you in the 3 months preceding the claim</li>
                <li>We are not liable for indirect, incidental, consequential, or punitive damages</li>
                <li>We are not liable for loss of profits, revenue, data, or business opportunities</li>
                <li>We are not responsible for third-party platform changes, outages, or policy violations</li>
                <li>Results from marketing campaigns are not guaranteed as they depend on multiple external factors</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">10. Disclaimers</h2>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>We do not guarantee specific results from marketing campaigns</li>
                <li>Third-party platform (Google, Meta, etc.) policies are beyond our control</li>
                <li>Ad account suspensions by platforms are not our responsibility</li>
                <li>Market conditions and competition may affect campaign performance</li>
                <li>Past performance does not guarantee future results</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">11. Termination</h2>
              
              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">11.1 Termination by Client</h3>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>You may terminate with 30 days written notice</li>
                <li>Fees for work completed up to termination date are non-refundable</li>
                <li>Ongoing campaigns will be paused and access handed over</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">11.2 Termination by Us</h3>
              <p className="text-gray-700 mb-4">We may terminate services immediately if:</p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>You breach these Terms or any service agreement</li>
                <li>Payment is overdue by more than 30 days</li>
                <li>You engage in fraudulent or illegal activities</li>
                <li>Your actions harm our reputation or business</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">11.3 Effect of Termination</h3>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>All outstanding payments become immediately due</li>
                <li>Access to our platform and tools will be revoked</li>
                <li>Confidentiality obligations remain in effect</li>
                <li>Intellectual property rights as defined above shall apply</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">12. Dispute Resolution</h2>
              <p className="text-gray-700 mb-4">
                In case of any dispute arising from these Terms or our services:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Parties shall first attempt to resolve disputes amicably through negotiation</li>
                <li>If unresolved within 30 days, disputes shall be referred to arbitration</li>
                <li>Arbitration shall be conducted in Faridabad, Haryana under the Arbitration and Conciliation Act, 1996</li>
                <li>The arbitration shall be conducted in English</li>
                <li>The decision of the arbitrator shall be final and binding</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">13. Governing Law</h2>
              <p className="text-gray-700 mb-4">
                These Terms shall be governed by and construed in accordance with the laws of India. Any legal proceedings 
                shall be subject to the exclusive jurisdiction of the courts in Faridabad, Haryana.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">14. Modifications to Terms</h2>
              <p className="text-gray-700 mb-4">
                We reserve the right to modify these Terms at any time. Changes will be effective upon posting on our website. 
                Continued use of our services after modifications constitutes acceptance of the updated Terms.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">15. Severability</h2>
              <p className="text-gray-700 mb-4">
                If any provision of these Terms is found to be unenforceable or invalid, that provision shall be limited or 
                eliminated to the minimum extent necessary, and the remaining provisions shall continue in full force and effect.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">16. Entire Agreement</h2>
              <p className="text-gray-700 mb-4">
                These Terms, along with our Privacy Policy, Refund Policy, and any service-specific agreements, constitute the 
                entire agreement between you and us regarding the use of our services.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">17. Contact Information</h2>
              <p className="text-gray-700 mb-4">
                For any questions or concerns regarding these Terms, please contact us:
              </p>
              <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-6 rounded-xl border border-purple-200">
                <p className="text-gray-700 mb-1"><strong>GLINETECH TECHNOLOGY PRIVATE LIMITED</strong></p>
                <p className="text-gray-700 mb-1">454, SURYA VIHAR PART 2, Amarnagar (Faridabad)</p>
                <p className="text-gray-700 mb-1">Faridabad, Faridabad- 121003, Haryana, India</p>
                <p className="text-gray-700 mb-1"><strong>CIN:</strong> U62099HR2024PTC125308</p>
                <p className="text-gray-700 mb-1"><strong>Email:</strong> <a href="mailto:support@marketiq.click" className="text-purple-600 hover:text-purple-700">support@marketiq.click</a></p>
                <p className="text-gray-700"><strong>Phone:</strong> <a href="tel:+917042740180" className="text-purple-600 hover:text-purple-700">+91 70427 40180</a></p>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
