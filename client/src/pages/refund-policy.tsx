import { Layout } from "@/components/layout";
import { motion } from "framer-motion";

export default function RefundPolicyPage() {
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
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Refund & Cancellation Policy</h1>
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
                <p className="text-gray-700"><strong>Phone:</strong> +91 70566 36354</p>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Overview</h2>
              <p className="text-gray-700 mb-4">
                This Refund & Cancellation Policy outlines the terms and conditions for refunds and service cancellations 
                for all services provided by GLINETECH TECHNOLOGY PRIVATE LIMITED (operating as "MarketIQ"). We strive to 
                ensure client satisfaction while maintaining fair business practices.
              </p>
              <p className="text-gray-700 mb-4">
                By engaging our services, you acknowledge that you have read, understood, and agree to the terms of this policy.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. Service Categories</h2>
              <p className="text-gray-700 mb-4">Our services are categorized as follows for refund purposes:</p>
              
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
                  <h4 className="font-bold text-blue-800 mb-2">Category A: Setup Services</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Ad account setup</li>
                    <li>• Campaign setup</li>
                    <li>• Pixel/tracking integration</li>
                    <li>• Initial optimization</li>
                  </ul>
                </div>
                <div className="bg-purple-50 p-4 rounded-xl border border-purple-200">
                  <h4 className="font-bold text-purple-800 mb-2">Category B: Ongoing Services</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Monthly ad management</li>
                    <li>• SEO retainers</li>
                    <li>• Maintenance contracts</li>
                    <li>• Consulting services</li>
                  </ul>
                </div>
                <div className="bg-green-50 p-4 rounded-xl border border-green-200">
                  <h4 className="font-bold text-green-800 mb-2">Category C: Development</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Website development</li>
                    <li>• Bot development</li>
                    <li>• CRM development</li>
                    <li>• Custom software</li>
                  </ul>
                </div>
                <div className="bg-orange-50 p-4 rounded-xl border border-orange-200">
                  <h4 className="font-bold text-orange-800 mb-2">Category D: Ad Spend</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Google Ads spend</li>
                    <li>• Meta Ads spend</li>
                    <li>• Other platform spend</li>
                    <li>• Third-party costs</li>
                  </ul>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Refund Eligibility</h2>

              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">3.1 Category A: Setup Services</h3>
              <div className="bg-gray-50 p-4 rounded-lg mb-4">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Timeline</th>
                      <th className="text-left py-2">Refund Eligibility</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="py-2">Before work begins</td>
                      <td className="py-2 text-green-600 font-semibold">100% refund</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">Work started but not completed</td>
                      <td className="py-2 text-yellow-600 font-semibold">50% refund</td>
                    </tr>
                    <tr>
                      <td className="py-2">Work completed and delivered</td>
                      <td className="py-2 text-red-600 font-semibold">No refund</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">3.2 Category B: Ongoing Services</h3>
              <div className="bg-gray-50 p-4 rounded-lg mb-4">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Timeline</th>
                      <th className="text-left py-2">Refund Eligibility</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="py-2">Before billing cycle starts</td>
                      <td className="py-2 text-green-600 font-semibold">100% refund</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">Within first 7 days of cycle</td>
                      <td className="py-2 text-yellow-600 font-semibold">Pro-rated refund minus work done</td>
                    </tr>
                    <tr>
                      <td className="py-2">After 7 days of cycle</td>
                      <td className="py-2 text-red-600 font-semibold">No refund for current cycle</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">3.3 Category C: Development Projects</h3>
              <div className="bg-gray-50 p-4 rounded-lg mb-4">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Project Stage</th>
                      <th className="text-left py-2">Refund Eligibility</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="py-2">Before design phase</td>
                      <td className="py-2 text-green-600 font-semibold">100% refund minus consultation fees</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">During design phase</td>
                      <td className="py-2 text-yellow-600 font-semibold">75% refund</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">During development (0-50%)</td>
                      <td className="py-2 text-yellow-600 font-semibold">50% refund</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">During development (50-100%)</td>
                      <td className="py-2 text-orange-600 font-semibold">25% refund</td>
                    </tr>
                    <tr>
                      <td className="py-2">After delivery/launch</td>
                      <td className="py-2 text-red-600 font-semibold">No refund</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">3.4 Category D: Ad Spend</h3>
              <div className="bg-red-50 p-4 rounded-lg mb-4 border border-red-200">
                <p className="text-red-800 font-semibold mb-2">⚠️ Important Notice</p>
                <p className="text-gray-700">
                  <strong>Ad spend is NON-REFUNDABLE.</strong> Once funds are transferred to advertising platforms 
                  (Google Ads, Meta Ads, etc.), they cannot be refunded by us. Any unused ad spend must be claimed 
                  directly from the respective platform according to their policies.
                </p>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. Cancellation Policy</h2>

              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">4.1 How to Cancel</h3>
              <p className="text-gray-700 mb-4">To cancel a service, you must:</p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Send a written cancellation request via email to <a href="mailto:support@marketiq.click" className="text-purple-600">support@marketiq.click</a></li>
                <li>Include your name, contact details, and order/invoice number</li>
                <li>Specify the service(s) you wish to cancel</li>
                <li>Provide reason for cancellation (optional but helpful)</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">4.2 Notice Periods</h3>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li><strong>Setup Services:</strong> Can be cancelled anytime before completion</li>
                <li><strong>Monthly Services:</strong> Minimum 7 days notice before next billing cycle</li>
                <li><strong>Annual Contracts:</strong> 30 days written notice required</li>
                <li><strong>Development Projects:</strong> Written notice at any milestone stage</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">4.3 Cancellation by Us</h3>
              <p className="text-gray-700 mb-4">We reserve the right to cancel services if:</p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Payment is not received within 15 days of the due date</li>
                <li>Client violates our Terms of Service</li>
                <li>Client engages in illegal or unethical activities</li>
                <li>Continued service would harm our reputation or violate platform policies</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">5. Refund Process</h2>

              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">5.1 Requesting a Refund</h3>
              <ol className="list-decimal pl-6 text-gray-700 mb-4 space-y-2">
                <li>Submit a refund request via email to support@marketiq.click</li>
                <li>Include order/invoice details and reason for refund</li>
                <li>Provide any supporting documentation if applicable</li>
                <li>Our team will acknowledge your request within 2 business days</li>
              </ol>

              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">5.2 Processing Timeline</h3>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li><strong>Review:</strong> 3-5 business days to review and approve/reject</li>
                <li><strong>Processing:</strong> 5-7 business days after approval</li>
                <li><strong>Bank Transfer:</strong> 3-5 additional business days for funds to appear</li>
                <li><strong>Total Time:</strong> Typically 10-15 business days from request to receipt</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">5.3 Refund Methods</h3>
              <p className="text-gray-700 mb-4">
                Refunds will be processed to the original payment method used:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li><strong>Bank Transfer:</strong> Refunded to the same bank account</li>
                <li><strong>UPI:</strong> Refunded to the same UPI ID or linked bank account</li>
                <li><strong>Credit/Debit Card:</strong> Refunded to the same card (may take 7-14 days)</li>
                <li><strong>Cryptocurrency:</strong> Refunded in equivalent INR via bank transfer</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">6. Non-Refundable Items</h2>
              <p className="text-gray-700 mb-4">The following are NOT eligible for refunds:</p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Ad spend transferred to advertising platforms</li>
                <li>Third-party software licenses or subscriptions purchased on your behalf</li>
                <li>Domain name registrations and renewals</li>
                <li>Hosting fees paid to third-party providers</li>
                <li>Consultation fees for completed consultations</li>
                <li>Rush or expedited service fees</li>
                <li>Services where client-side delays caused project timeline extension</li>
                <li>Custom development work after client approval of deliverables</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">7. Special Circumstances</h2>

              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">7.1 Platform Policy Changes</h3>
              <p className="text-gray-700 mb-4">
                If advertising platform policy changes (by Google, Meta, etc.) prevent us from delivering the agreed service:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>We will offer alternative solutions when possible</li>
                <li>Pro-rated refund for services that cannot be delivered</li>
                <li>Ad spend already utilized is non-refundable</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">7.2 Account Suspensions</h3>
              <p className="text-gray-700 mb-4">
                If your advertising account is suspended by the platform:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Setup fees for work completed are non-refundable</li>
                <li>Unused management fees may be credited toward future services</li>
                <li>We will assist with appeal processes at no additional charge</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">7.3 Force Majeure</h3>
              <p className="text-gray-700 mb-4">
                In case of events beyond our control (natural disasters, government actions, etc.), 
                we will work with clients to find mutually acceptable solutions.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">8. Dispute Resolution</h2>
              <p className="text-gray-700 mb-4">
                If you disagree with our refund decision:
              </p>
              <ol className="list-decimal pl-6 text-gray-700 mb-4 space-y-2">
                <li>Contact our support team for escalation</li>
                <li>Request a review by our management team</li>
                <li>Provide additional supporting documentation</li>
                <li>We will provide a final decision within 10 business days</li>
              </ol>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">9. Contact for Refunds</h2>
              <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-6 rounded-xl border border-purple-200">
                <p className="text-gray-700 mb-1"><strong>GLINETECH TECHNOLOGY PRIVATE LIMITED</strong></p>
                <p className="text-gray-700 mb-1">454, SURYA VIHAR PART 2, Amarnagar (Faridabad)</p>
                <p className="text-gray-700 mb-1">Faridabad, Faridabad- 121003, Haryana, India</p>
                <p className="text-gray-700 mb-1"><strong>Email:</strong> <a href="mailto:support@marketiq.click" className="text-purple-600 hover:text-purple-700">support@marketiq.click</a></p>
                <p className="text-gray-700 mb-1"><strong>Phone:</strong> <a href="tel:+917056636354" className="text-purple-600 hover:text-purple-700">+91 70566 36354</a></p>
                <p className="text-gray-700"><strong>Working Hours:</strong> Monday - Saturday, 10:00 AM - 8:00 PM IST</p>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">10. Policy Updates</h2>
              <p className="text-gray-700 mb-4">
                We reserve the right to update this Refund & Cancellation Policy at any time. Changes will be posted 
                on our website with the updated date. For ongoing services, the policy in effect at the time of 
                service commencement will apply.
              </p>
            </motion.div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
