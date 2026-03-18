import React from 'react';

const PrivacyPolicy: React.FC = () => {
    return (
        <div className="min-h-screen bg-[#0B1118] py-12 px-4 sm:px-6 lg:px-8 mt-[100px]">
            <div className="max-w-4xl mx-auto">
                <div className="bg-[#111A23] shadow-lg rounded-lg overflow-hidden">
                    <div className="px-6 py-8 sm:px-8 sm:py-10">
                        {/* Header */}
                        <div className="mb-8">
                            <h1 className="text-3xl font-bold text-[#F7F3EA] mb-4">Privacy Policy</h1>
                            <div className="text-sm text-[#7F8B99] space-y-1">
                                <p><strong>Effective Date:</strong> 10-05-2020</p>
                                <p><strong>Last Updated:</strong> 10-05-2023</p>
                            </div>
                        </div>

                        {/* Table of Contents */}
                        <div className="mb-8 p-4 bg-[#0F1720] rounded-lg">
                            <h2 className="text-lg font-semibold text-[#D7DFEA] mb-3">Table of Contents</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                                <a href="#introduction" className="text-[#CFA85A] hover:text-[#E0C280] transition-colors">1. Introduction</a>
                                <a href="#information-collect" className="text-[#CFA85A] hover:text-[#E0C280] transition-colors">2. Information We Collect</a>
                                <a href="#how-we-use" className="text-[#CFA85A] hover:text-[#E0C280] transition-colors">3. How We Use Your Information</a>
                                <a href="#information-sharing" className="text-[#CFA85A] hover:text-[#E0C280] transition-colors">4. Information Sharing</a>
                                <a href="#data-security" className="text-[#CFA85A] hover:text-[#E0C280] transition-colors">5. Data Security</a>
                                <a href="#data-retention" className="text-[#CFA85A] hover:text-[#E0C280] transition-colors">6. Data Retention</a>
                                <a href="#privacy-rights" className="text-[#CFA85A] hover:text-[#E0C280] transition-colors">7. Your Privacy Rights</a>
                                <a href="#international-transfers" className="text-[#CFA85A] hover:text-[#E0C280] transition-colors">8. International Data Transfers</a>
                                <a href="#childrens-privacy" className="text-[#CFA85A] hover:text-[#E0C280] transition-colors">9. Children's Privacy</a>
                                <a href="#third-party" className="text-[#CFA85A] hover:text-[#E0C280] transition-colors">10. Third-Party Links</a>
                                <a href="#updates" className="text-[#CFA85A] hover:text-[#E0C280] transition-colors">11. Policy Updates</a>
                                <a href="#contact" className="text-[#CFA85A] hover:text-[#E0C280] transition-colors">12. Contact Information</a>
                            </div>
                        </div>

                        {/* Content Sections */}
                        <div className="prose prose-invert max-w-none space-y-8">

                            {/* Section 1 */}
                            <section id="introduction">
                                <h2 className="text-2xl font-semibold text-[#F7F3EA] mb-4">1. Introduction</h2>
                                <p className="text-[#9DB0C3] leading-relaxed">
                                    This Privacy Policy describes how [COMPANY NAME] ("we," "us," or "our") collects, uses, and shares your personal information when you use our cryptocurrency investment platform (the "Platform"). By using our Platform, you consent to the practices described in this Privacy Policy.
                                </p>
                            </section>

                            {/* Section 2 */}
                            <section id="information-collect">
                                <h2 className="text-2xl font-semibold text-[#F7F3EA] mb-4">2. Information We Collect</h2>

                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-xl font-medium text-[#D7DFEA] mb-3">2.1 Personal Information</h3>
                                        <ul className="list-disc list-inside text-[#9DB0C3] space-y-2">
                                            <li><strong>Identity Verification:</strong> Full name, date of birth, government-issued ID, Social Security Number or tax identification number, address, phone number</li>
                                            <li><strong>Financial Information:</strong> Bank account details, payment card information, transaction history, investment portfolio data, income information</li>
                                            <li><strong>Account Information:</strong> Email address, username, password (encrypted), security questions and answers</li>
                                            <li><strong>Communication Data:</strong> Customer support conversations, feedback, survey responses</li>
                                        </ul>
                                    </div>

                                    <div>
                                        <h3 className="text-xl font-medium text-[#D7DFEA] mb-3">2.2 Automatically Collected Information</h3>
                                        <ul className="list-disc list-inside text-[#9DB0C3] space-y-2">
                                            <li><strong>Device Information:</strong> IP address, browser type, operating system, device identifiers</li>
                                            <li><strong>Usage Data:</strong> Pages viewed, time spent on Platform, click patterns, feature usage</li>
                                            <li><strong>Location Data:</strong> General geographic location based on IP address</li>
                                            <li><strong>Cookies and Tracking:</strong> Session cookies, preference cookies, analytics cookies</li>
                                        </ul>
                                    </div>

                                    <div>
                                        <h3 className="text-xl font-medium text-[#D7DFEA] mb-3">2.3 Blockchain and Transaction Data</h3>
                                        <ul className="list-disc list-inside text-[#9DB0C3] space-y-2">
                                            <li><strong>Wallet Addresses:</strong> Cryptocurrency wallet addresses you connect to our Platform</li>
                                            <li><strong>Transaction Records:</strong> Blockchain transaction hashes, amounts, timestamps</li>
                                            <li><strong>Trading Activity:</strong> Order history, portfolio performance, investment preferences</li>
                                        </ul>
                                    </div>
                                </div>
                            </section>

                            {/* Section 3 */}
                            <section id="how-we-use">
                                <h2 className="text-2xl font-semibold text-[#F7F3EA] mb-4">3. How We Use Your Information</h2>

                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-xl font-medium text-[#D7DFEA] mb-3">3.1 Platform Operations</h3>
                                        <ul className="list-disc list-inside text-[#9DB0C3] space-y-1">
                                            <li>Facilitate cryptocurrency transactions and investments</li>
                                            <li>Maintain and secure user accounts</li>
                                            <li>Process deposits, withdrawals, and trades</li>
                                            <li>Calculate fees, taxes, and portfolio performance</li>
                                        </ul>
                                    </div>

                                    <div>
                                        <h3 className="text-xl font-medium text-[#D7DFEA] mb-3">3.2 Compliance and Security</h3>
                                        <ul className="list-disc list-inside text-[#9DB0C3] space-y-1">
                                            <li>Verify user identity (KYC/AML compliance)</li>
                                            <li>Detect and prevent fraud, money laundering, and other illegal activities</li>
                                            <li>Comply with regulatory requirements and legal obligations</li>
                                            <li>Monitor for suspicious activities and security threats</li>
                                        </ul>
                                    </div>

                                    <div>
                                        <h3 className="text-xl font-medium text-[#D7DFEA] mb-3">3.3 Communication and Support</h3>
                                        <ul className="list-disc list-inside text-[#9DB0C3] space-y-1">
                                            <li>Provide customer support and technical assistance</li>
                                            <li>Send transaction confirmations and account notifications</li>
                                            <li>Deliver marketing communications (with consent)</li>
                                            <li>Conduct user research and gather feedback</li>
                                        </ul>
                                    </div>

                                    <div>
                                        <h3 className="text-xl font-medium text-[#D7DFEA] mb-3">3.4 Platform Improvement</h3>
                                        <ul className="list-disc list-inside text-[#9DB0C3] space-y-1">
                                            <li>Analyze usage patterns to improve our services</li>
                                            <li>Develop new features and products</li>
                                            <li>Conduct security assessments and risk management</li>
                                            <li>Generate anonymized analytics and reporting</li>
                                        </ul>
                                    </div>
                                </div>
                            </section>

                            {/* Section 4 */}
                            <section id="information-sharing">
                                <h2 className="text-2xl font-semibold text-[#F7F3EA] mb-4">4. Information Sharing and Disclosure</h2>

                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-xl font-medium text-[#D7DFEA] mb-3">4.1 We May Share Information With:</h3>
                                        <ul className="list-disc list-inside text-[#9DB0C3] space-y-2">
                                            <li><strong>Regulatory Authorities:</strong> Government agencies, financial regulators, law enforcement when required by law</li>
                                            <li><strong>Service Providers:</strong> Third-party vendors who assist with platform operations (payment processors, identity verification services, cloud storage providers)</li>
                                            <li><strong>Business Partners:</strong> Cryptocurrency exchanges, liquidity providers, custodial services</li>
                                            <li><strong>Legal Compliance:</strong> Courts, attorneys, auditors when required for legal proceedings</li>
                                        </ul>
                                    </div>

                                    <div className="bg-[#0F1720] p-4 rounded-lg">
                                        <h3 className="text-xl font-medium text-[#E0C280] mb-2">4.2 We Do Not Sell Personal Information</h3>
                                        <p className="text-[#9DB0C3]">We do not sell, rent, or trade your personal information to third parties for their marketing purposes.</p>
                                    </div>
                                </div>
                            </section>

                            {/* Section 5 */}
                            <section id="data-security">
                                <h2 className="text-2xl font-semibold text-[#F7F3EA] mb-4">5. Data Security</h2>

                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-xl font-medium text-[#D7DFEA] mb-3">5.1 Security Measures</h3>
                                        <ul className="list-disc list-inside text-[#9DB0C3] space-y-1">
                                            <li>Industry-standard encryption for data in transit and at rest</li>
                                            <li>Multi-factor authentication requirements</li>
                                            <li>Regular security audits and penetration testing</li>
                                            <li>Employee access controls and security training</li>
                                            <li>Cold storage for cryptocurrency assets</li>
                                        </ul>
                                    </div>

                                    <div>
                                        <h3 className="text-xl font-medium text-[#D7DFEA] mb-3">5.2 Data Breach Response</h3>
                                        <p className="text-[#9DB0C3] mb-2">In the event of a data breach, we will:</p>
                                        <ul className="list-disc list-inside text-[#9DB0C3] space-y-1">
                                            <li>Investigate and contain the incident immediately</li>
                                            <li>Notify affected users within 72 hours</li>
                                            <li>Report to relevant authorities as required by law</li>
                                            <li>Provide credit monitoring services if necessary</li>
                                        </ul>
                                    </div>
                                </div>
                            </section>

                            {/* Section 6 */}
                            <section id="data-retention">
                                <h2 className="text-2xl font-semibold text-[#F7F3EA] mb-4">6. Data Retention</h2>
                                <p className="text-[#9DB0C3] mb-3">We retain your personal information for as long as necessary to:</p>
                                <ul className="list-disc list-inside text-[#9DB0C3] space-y-1">
                                    <li>Provide our services and maintain your account</li>
                                    <li>Comply with legal and regulatory requirements (typically 5-7 years for financial records)</li>
                                    <li>Resolve disputes and enforce our agreements</li>
                                    <li>Detect and prevent fraud or other illegal activities</li>
                                </ul>
                            </section>

                            {/* Section 7 */}
                            <section id="privacy-rights">
                                <h2 className="text-2xl font-semibold text-[#F7F3EA] mb-4">7. Your Privacy Rights</h2>

                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-xl font-medium text-[#D7DFEA] mb-3">7.1 Access and Control</h3>
                                        <ul className="list-disc list-inside text-[#9DB0C3] space-y-1">
                                            <li><strong>Access:</strong> Request copies of your personal information</li>
                                            <li><strong>Correction:</strong> Update or correct inaccurate information</li>
                                            <li><strong>Deletion:</strong> Request deletion of your information (subject to legal requirements)</li>
                                            <li><strong>Portability:</strong> Receive your data in a structured, machine-readable format</li>
                                        </ul>
                                    </div>

                                    <div>
                                        <h3 className="text-xl font-medium text-[#D7DFEA] mb-3">7.2 Communication Preferences</h3>
                                        <ul className="list-disc list-inside text-[#9DB0C3] space-y-1">
                                            <li>Opt out of marketing communications</li>
                                            <li>Choose notification preferences</li>
                                            <li>Update contact information</li>
                                        </ul>
                                    </div>
                                </div>
                            </section>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
