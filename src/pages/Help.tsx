import React, { useState } from 'react';
import { Search, Mail, Phone, MessageCircle, ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const Help: React.FC = () => {
  const [activeTab, setActiveTab] = useState('faq');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqItems, setOpenFaqItems] = useState<Set<number>>(new Set());

  const tabs = [
    { id: 'faq', label: 'FAQ' },
    { id: 'contact', label: 'Contact Us' },
    { id: 'policies', label: 'Policies' },
  ];

  const faqItems = [
    {
      question: 'How do I redeem my purchased deal?',
      answer: 'After purchasing a deal, you\'ll receive a confirmation email with a unique voucher code. Simply present this code at the merchant location or follow the redemption instructions provided in your email.'
    },
    {
      question: 'What if I\'m not satisfied with my purchase?',
      answer: 'We offer a 100% money-back guarantee within 24 hours of purchase, no questions asked. After 24 hours, refunds are subject to the merchant\'s policy.'
    },
    {
      question: 'How long are deals valid for?',
      answer: 'Each deal has its own expiry date clearly displayed on the deal page. Most deals are valid for 3-6 months from the purchase date. You cannot use expired deals.'
    },
    {
      question: 'Can I buy deals as gifts?',
      answer: 'Yes! Many of our deals make great gifts. You can forward the confirmation email to the recipient, or print the voucher to give as a physical gift.'
    },
    {
      question: 'What happens if the merchant goes out of business?',
      answer: 'In the rare event that a merchant closes before you redeem your voucher, we will provide a full refund or help you find a suitable replacement deal.'
    },
    {
      question: 'How do I change or cancel my order?',
      answer: 'You can cancel your order within 24 hours for a full refund. After 24 hours, cancellations are subject to the merchant\'s policy. Contact us through the contact form below.'
    },
    {
      question: 'Are there any restrictions on deals?',
      answer: 'Each deal has specific terms and conditions listed on the deal page. Common restrictions include advance booking requirements, valid days/hours, and expiry dates.'
    },
    {
      question: 'How do I create a merchant account?',
      answer: 'To become a merchant partner, contact us through the contact form with "Merchant Partnership" in the subject line. Our business development team will reach out within 2 business days.'
    }
  ];

  const filteredFaqItems = faqItems.filter(item =>
    item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleFaqItem = (index: number) => {
    const newOpenItems = new Set(openFaqItems);
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index);
    } else {
      newOpenItems.add(index);
    }
    setOpenFaqItems(newOpenItems);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'faq':
        return (
          <div>
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for answers..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="space-y-4">
              {filteredFaqItems.map((item, index) => (
                <div key={index} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                  <button
                    onClick={() => toggleFaqItem(index)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-medium text-gray-900">{item.question}</span>
                    {openFaqItems.has(index) ? (
                      <ChevronUp className="h-5 w-5 text-gray-500" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-gray-500" />
                    )}
                  </button>
                  {openFaqItems.has(index) && (
                    <div className="px-6 pb-4">
                      <p className="text-gray-700 leading-relaxed">{item.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {filteredFaqItems.length === 0 && (
              <div className="text-center py-12">
                <HelpCircle className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No results found</h3>
                <p className="text-gray-600">
                  Try different keywords or contact us directly for help.
                </p>
              </div>
            )}
          </div>
        );

      case 'contact':
        return (
          <div>
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Contact Us</h2>
              <p className="text-gray-600">
                We're here to help! Reach out to us through any of the following channels.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white rounded-xl shadow-sm p-6 text-center">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="h-6 w-6 text-teal-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Email Support</h3>
                <p className="text-gray-600 mb-3">Get help via email</p>
                <a
                  href="mailto:support@groupdeal.com"
                  className="text-teal-600 hover:text-teal-700 font-medium"
                >
                  support@groupdeal.com
                </a>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Phone Support</h3>
                <p className="text-gray-600 mb-3">Mon-Fri, 9AM-6PM EST</p>
                <a
                  href="tel:+1-800-GROUP-DEAL"
                  className="text-teal-600 hover:text-teal-700 font-medium"
                >
                  1-800-GROUP-DEAL
                </a>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Live Chat</h3>
                <p className="text-gray-600 mb-3">Chat with us in real-time</p>
                <button className="text-teal-600 hover:text-teal-700 font-medium">
                  Start Chat
                </button>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Send us a message</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Subject
                  </label>
                  <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:border-transparent">
                    <option>General Inquiry</option>
                    <option>Deal Issue</option>
                    <option>Account Problem</option>
                    <option>Refund Request</option>
                    <option>Merchant Partnership</option>
                    <option>Technical Support</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    placeholder="Tell us how we can help you..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full md:w-auto px-6 py-2 bg-teal-600 hover:bg-teal-700 text-white font-medium rounded-lg transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        );

      case 'policies':
        return (
          <div>
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Policies & Terms</h2>
              <p className="text-gray-600">
                Important information about using GroupDeal
              </p>
            </div>

            <div className="space-y-8">
              {/* Terms of Service */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Terms of Service</h3>
                <div className="prose max-w-none text-gray-700">
                  <p className="mb-4">
                    By using GroupDeal, you agree to the following terms and conditions:
                  </p>
                  <ul className="list-disc ml-6 space-y-2 mb-4">
                    <li>You must be 18 years or older to make purchases</li>
                    <li>All sales are final unless otherwise specified</li>
                    <li>Vouchers cannot be exchanged for cash</li>
                    <li>Deals are subject to availability and merchant terms</li>
                    <li>You are responsible for reading all deal terms before purchasing</li>
                  </ul>
                  <p>
                    GroupDeal reserves the right to modify these terms at any time. 
                    Continued use of the platform constitutes acceptance of any changes.
                  </p>
                </div>
              </div>

              {/* Privacy Policy */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Privacy Policy</h3>
                <div className="prose max-w-none text-gray-700">
                  <p className="mb-4">
                    We are committed to protecting your privacy and personal information:
                  </p>
                  <ul className="list-disc ml-6 space-y-2 mb-4">
                    <li>We collect only necessary information to provide our services</li>
                    <li>Your data is encrypted and securely stored</li>
                    <li>We never sell your personal information to third parties</li>
                    <li>You can request deletion of your account data at any time</li>
                    <li>We use cookies to improve your browsing experience</li>
                  </ul>
                  <p>
                    For detailed information about data collection and usage, 
                    please contact our privacy team.
                  </p>
                </div>
              </div>

              {/* Refund Policy */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Refund Policy</h3>
                <div className="prose max-w-none text-gray-700">
                  <p className="mb-4">
                    Our refund policy is designed to be fair and transparent:
                  </p>
                  <ul className="list-disc ml-6 space-y-2 mb-4">
                    <li><strong>24-Hour Guarantee:</strong> Full refund within 24 hours of purchase</li>
                    <li><strong>Merchant Issues:</strong> Full refund if merchant is unable to honor deal</li>
                    <li><strong>Service Problems:</strong> Partial or full refund based on the issue</li>
                    <li><strong>Expired Deals:</strong> No refunds for deals used after expiry date</li>
                    <li><strong>Change of Mind:</strong> Refunds subject to merchant policy after 24 hours</li>
                  </ul>
                  <p>
                    Refunds are processed within 3-5 business days to your original payment method.
                  </p>
                </div>
              </div>

              {/* Merchant Guidelines */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Merchant Guidelines</h3>
                <div className="prose max-w-none text-gray-700">
                  <p className="mb-4">
                    Guidelines for businesses partnering with GroupDeal:
                  </p>
                  <ul className="list-disc ml-6 space-y-2 mb-4">
                    <li>Deals must represent genuine value to customers</li>
                    <li>All terms and restrictions must be clearly stated</li>
                    <li>Sufficient inventory must be available to meet demand</li>
                    <li>Customer service standards must be maintained</li>
                    <li>Deals cannot discriminate against voucher holders</li>
                  </ul>
                  <p>
                    Violation of these guidelines may result in removal from the platform.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Help Center</h1>
          <p className="text-gray-600">
            Find answers to your questions or get in touch with our support team
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex justify-center space-x-8">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm ${
                      isActive
                        ? 'border-teal-500 text-teal-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        {renderTabContent()}
      </div>
    </div>
  );
};

export default Help;