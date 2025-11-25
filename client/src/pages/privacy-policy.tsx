import { Layout } from "@/components/layout";
import { motion } from "framer-motion";

export default function PrivacyPolicyPage() {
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
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Privacy Policy</h1>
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

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Introduction</h2>
              <p className="text-gray-700 mb-4">
                GLINETECH TECHNOLOGY PRIVATE LIMITED, operating under the brand name "MarketIQ" (hereinafter referred to as "we," "us," "our," or "Company"), 
                is committed to protecting the privacy and security of your personal information. This Privacy Policy explains how we collect, use, disclose, 
                and safeguard your information when you visit our website marketiq.click and use our services.
              </p>
              <p className="text-gray-700 mb-4">
                By accessing our website or using our services, you consent to the practices described in this Privacy Policy. If you do not agree with 
                the terms of this Privacy Policy, please do not access our website or use our services.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. Information We Collect</h2>
              
              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">2.1 Personal Information</h3>
              <p className="text-gray-700 mb-4">We may collect the following personal information when you use our services:</p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li><strong>Identity Information:</strong> Full name, business name, job title, and company details</li>
                <li><strong>Contact Information:</strong> Email address, phone number, postal address, and messaging platform usernames</li>
                <li><strong>Account Information:</strong> Username, password (encrypted), and account preferences</li>
                <li><strong>Financial Information:</strong> Billing address, payment card details (processed through secure payment gateways), transaction history</li>
                <li><strong>Business Information:</strong> Website URLs, social media profiles, advertising account details, and marketing campaign data</li>
                <li><strong>Communication Data:</strong> Correspondence with our support team, feedback, and service inquiries</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">2.2 Automatically Collected Information</h3>
              <p className="text-gray-700 mb-4">When you visit our website, we automatically collect:</p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li><strong>Device Information:</strong> IP address, browser type, operating system, device type, and screen resolution</li>
                <li><strong>Usage Data:</strong> Pages visited, time spent on pages, click patterns, and navigation paths</li>
                <li><strong>Cookies and Tracking Technologies:</strong> Session cookies, persistent cookies, pixel tags, and web beacons</li>
                <li><strong>Referral Information:</strong> The website or source that referred you to our services</li>
                <li><strong>Location Data:</strong> Approximate geographic location based on IP address</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">2.3 Third-Party Platform Data</h3>
              <p className="text-gray-700 mb-4">
                When you connect your advertising accounts (Google Ads, Meta Ads, etc.) to our platform, we may access:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Advertising campaign performance metrics</li>
                <li>Audience insights and demographic data</li>
                <li>Conversion tracking data</li>
                <li>Ad spend and billing information</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. How We Use Your Information</h2>
              <p className="text-gray-700 mb-4">We use the collected information for the following purposes:</p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li><strong>Service Delivery:</strong> To provide marketing services, website development, CRM solutions, and technical support</li>
                <li><strong>Account Management:</strong> To create, maintain, and manage your account and provide customer support</li>
                <li><strong>Communication:</strong> To send service updates, marketing communications (with your consent), and respond to inquiries</li>
                <li><strong>Analytics & Improvement:</strong> To analyze usage patterns, improve our services, and develop new features</li>
                <li><strong>Advertising Optimization:</strong> To optimize advertising campaigns and provide performance reports</li>
                <li><strong>Legal Compliance:</strong> To comply with applicable laws, regulations, and legal obligations</li>
                <li><strong>Security:</strong> To detect, prevent, and address fraud, security breaches, and technical issues</li>
                <li><strong>Business Operations:</strong> To manage billing, invoicing, and financial transactions</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. Information Sharing and Disclosure</h2>
              <p className="text-gray-700 mb-4">We may share your information with:</p>
              
              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">4.1 Service Providers</h3>
              <p className="text-gray-700 mb-4">
                Third-party vendors who assist in providing our services, including:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Cloud hosting providers (for data storage and processing)</li>
                <li>Payment processors (for secure transaction handling)</li>
                <li>Analytics providers (for website and campaign analytics)</li>
                <li>Communication platforms (for email and messaging services)</li>
                <li>Advertising platforms (Google, Meta, etc. for campaign management)</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">4.2 Legal Requirements</h3>
              <p className="text-gray-700 mb-4">
                We may disclose your information when required by law, court order, or government request, or when we believe disclosure is necessary to:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Comply with legal obligations</li>
                <li>Protect our rights, privacy, safety, or property</li>
                <li>Prevent fraud or other illegal activities</li>
                <li>Respond to lawful requests from public authorities</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">4.3 Business Transfers</h3>
              <p className="text-gray-700 mb-4">
                In the event of a merger, acquisition, or sale of assets, your information may be transferred to the acquiring entity. 
                We will notify you of any such change in ownership or control of your personal information.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">5. Data Security</h2>
              <p className="text-gray-700 mb-4">
                We implement industry-standard security measures to protect your personal information, including:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>SSL/TLS encryption for data transmission</li>
                <li>Encrypted storage for sensitive data (passwords, payment information)</li>
                <li>Regular security audits and vulnerability assessments</li>
                <li>Access controls and authentication mechanisms</li>
                <li>Secure data centers with physical security measures</li>
                <li>Employee training on data protection practices</li>
              </ul>
              <p className="text-gray-700 mb-4">
                However, no method of transmission over the Internet or electronic storage is 100% secure. While we strive to protect your personal information, 
                we cannot guarantee absolute security.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">6. Data Retention</h2>
              <p className="text-gray-700 mb-4">
                We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer 
                retention period is required or permitted by law. The retention periods vary based on:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li><strong>Active Accounts:</strong> Data retained for the duration of your account plus 3 years after termination</li>
                <li><strong>Financial Records:</strong> Retained for 7 years as per Indian tax and accounting regulations</li>
                <li><strong>Marketing Data:</strong> Retained until you withdraw consent or request deletion</li>
                <li><strong>Legal Matters:</strong> Retained as long as necessary for legal proceedings or regulatory requirements</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">7. Your Rights</h2>
              <p className="text-gray-700 mb-4">Under applicable data protection laws, you have the following rights:</p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li><strong>Right to Access:</strong> Request a copy of your personal data we hold</li>
                <li><strong>Right to Rectification:</strong> Request correction of inaccurate or incomplete data</li>
                <li><strong>Right to Erasure:</strong> Request deletion of your personal data (subject to legal obligations)</li>
                <li><strong>Right to Restrict Processing:</strong> Request limitation of how we process your data</li>
                <li><strong>Right to Data Portability:</strong> Receive your data in a structured, machine-readable format</li>
                <li><strong>Right to Object:</strong> Object to processing based on legitimate interests or for direct marketing</li>
                <li><strong>Right to Withdraw Consent:</strong> Withdraw previously given consent at any time</li>
              </ul>
              <p className="text-gray-700 mb-4">
                To exercise these rights, please contact us at <a href="mailto:support@marketiq.click" className="text-purple-600 hover:text-purple-700">support@marketiq.click</a>. 
                We will respond to your request within 30 days.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">8. Cookies and Tracking Technologies</h2>
              <p className="text-gray-700 mb-4">Our website uses cookies and similar tracking technologies. Types of cookies we use:</p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li><strong>Essential Cookies:</strong> Required for basic website functionality and security</li>
                <li><strong>Analytics Cookies:</strong> Help us understand how visitors interact with our website</li>
                <li><strong>Marketing Cookies:</strong> Used to track advertising effectiveness and deliver personalized content</li>
                <li><strong>Preference Cookies:</strong> Remember your settings and preferences</li>
              </ul>
              <p className="text-gray-700 mb-4">
                You can manage cookie preferences through your browser settings. Note that disabling certain cookies may affect website functionality.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">9. Third-Party Links</h2>
              <p className="text-gray-700 mb-4">
                Our website may contain links to third-party websites, plugins, or applications. We are not responsible for the privacy practices 
                of these third parties. We encourage you to review the privacy policies of any third-party sites you visit.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">10. Children's Privacy</h2>
              <p className="text-gray-700 mb-4">
                Our services are not intended for individuals under the age of 18. We do not knowingly collect personal information from children. 
                If you believe we have collected data from a minor, please contact us immediately at support@marketiq.click.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">11. International Data Transfers</h2>
              <p className="text-gray-700 mb-4">
                Your information may be transferred to and processed in countries other than India where our service providers are located. 
                We ensure appropriate safeguards are in place for such transfers, including standard contractual clauses and data processing agreements.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">12. Changes to This Privacy Policy</h2>
              <p className="text-gray-700 mb-4">
                We may update this Privacy Policy from time to time. We will notify you of any material changes by:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
                <li>Posting the updated policy on our website with a new "Last Updated" date</li>
                <li>Sending an email notification to registered users</li>
                <li>Displaying a prominent notice on our website</li>
              </ul>
              <p className="text-gray-700 mb-4">
                Your continued use of our services after such modifications constitutes your acceptance of the updated Privacy Policy.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">13. Grievance Officer</h2>
              <p className="text-gray-700 mb-4">
                In accordance with the Information Technology Act, 2000 and rules made thereunder, the Grievance Officer can be contacted at:
              </p>
              <div className="bg-gray-50 p-6 rounded-xl mb-8 border border-gray-200">
                <p className="text-gray-700 mb-1"><strong>Name:</strong> Grievance Officer, GLINETECH TECHNOLOGY PRIVATE LIMITED</p>
                <p className="text-gray-700 mb-1"><strong>Address:</strong> 454, SURYA VIHAR PART 2, Amarnagar (Faridabad), Faridabad- 121003, Haryana, India</p>
                <p className="text-gray-700 mb-1"><strong>Email:</strong> support@marketiq.click</p>
                <p className="text-gray-700"><strong>Phone:</strong> +91 70566 36354</p>
                <p className="text-gray-700 mt-2"><strong>Working Hours:</strong> Monday to Saturday, 10:00 AM - 8:00 PM IST</p>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">14. Contact Us</h2>
              <p className="text-gray-700 mb-4">
                If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-6 rounded-xl border border-purple-200">
                <p className="text-gray-700 mb-1"><strong>GLINETECH TECHNOLOGY PRIVATE LIMITED</strong></p>
                <p className="text-gray-700 mb-1">454, SURYA VIHAR PART 2, Amarnagar (Faridabad)</p>
                <p className="text-gray-700 mb-1">Faridabad, Faridabad- 121003, Haryana, India</p>
                <p className="text-gray-700 mb-1"><strong>Email:</strong> <a href="mailto:support@marketiq.click" className="text-purple-600 hover:text-purple-700">support@marketiq.click</a></p>
                <p className="text-gray-700"><strong>Phone:</strong> <a href="tel:+917056636354" className="text-purple-600 hover:text-purple-700">+91 70566 36354</a></p>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
