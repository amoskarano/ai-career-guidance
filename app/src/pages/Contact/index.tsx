import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Clock, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';

import type { Page } from '@/App';

interface ContactPageProps {
  navigateTo: (page: Page, careerId?: string) => void;
}

export function ContactPage({ navigateTo }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      value: 'support@careerguide.co.ke',
      description: 'We\'ll respond within 24 hours',
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Phone',
      value: '+254 700 123 456',
      description: 'Mon-Fri, 8am-5pm EAT',
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Office',
      value: 'Nairobi, Kenya',
      description: 'Visit our headquarters',
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Working Hours',
      value: '8:00 AM - 5:00 PM',
      description: 'Monday to Friday',
    },
  ];

  const faqItems = [
    {
      question: 'How long does the assessment take?',
      answer: 'The complete assessment takes about 20-30 minutes. You can pause and resume at any time.',
    },
    {
      question: 'Is CareerGuide Kenya free to use?',
      answer: 'Yes! Our basic career assessment and recommendations are completely free for all Kenyan students.',
    },
    {
      question: 'Can I retake the assessments?',
      answer: 'Yes, you can retake the assessments as many times as you like to see how your results change.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="secondary" className="mb-4">Contact Us</Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              Get in{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Touch
              </span>
            </h1>
            <p className="text-lg text-slate-600">
              Have questions about CareerGuide Kenya? We\'re here to help! 
              Reach out to us through any of the channels below.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((item, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mx-auto mb-4">
                    {item.icon}
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-1">{item.title}</h3>
                  <p className="text-blue-600 font-medium mb-1">{item.value}</p>
                  <p className="text-sm text-slate-500">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <Badge variant="secondary" className="mb-4">Send a Message</Badge>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                We\'d Love to Hear From You
              </h2>
              <p className="text-slate-600 mb-8">
                Whether you have a question about our assessments, need help with your 
                results, or just want to say hello, we\'re here to help.
              </p>

              {isSubmitted ? (
                <Card className="bg-green-50 border-green-200">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold text-green-900 mb-2">Message Sent!</h3>
                    <p className="text-green-700">
                      Thank you for reaching out. We\'ll get back to you within 24 hours.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Your Name
                      </label>
                      <Input
                        type="text"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Email Address
                      </label>
                      <Input
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Subject
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    >
                      <option value="">Select a subject</option>
                      <option value="general">General Inquiry</option>
                      <option value="support">Technical Support</option>
                      <option value="assessment">Assessment Questions</option>
                      <option value="partnership">Partnership Opportunity</option>
                      <option value="feedback">Feedback</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Message
                    </label>
                    <textarea
                      rows={5}
                      placeholder="How can we help you?"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                      required
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-blue-600 hover:bg-blue-700"
                    size="lg"
                  >
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
                  </Button>
                </form>
              )}
            </div>

            {/* FAQ */}
            <div>
              <Badge variant="secondary" className="mb-4">Quick Answers</Badge>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {faqItems.map((item, index) => (
                  <Card key={index} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-slate-900 mb-2">{item.question}</h3>
                      <p className="text-slate-600 text-sm">{item.answer}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="mt-6 text-center">
                <Button variant="outline" onClick={() => navigateTo('faq')}>
                  View All FAQs
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">
            Connect With Us
          </h2>
          <p className="text-slate-600 mb-8">
            Follow us on social media for career tips, success stories, and updates
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            {[
              { name: 'Facebook', color: 'bg-blue-600' },
              { name: 'Twitter', color: 'bg-sky-500' },
              { name: 'LinkedIn', color: 'bg-blue-700' },
              { name: 'Instagram', color: 'bg-pink-600' },
            ].map((social, index) => (
              <Button
                key={index}
                variant="outline"
                className="flex items-center gap-2"
                onClick={() => alert(`Coming soon: ${social.name} page!`)}
              >
                <div className={`w-4 h-4 ${social.color} rounded-full`} />
                {social.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="overflow-hidden">
            <div className="h-96 bg-slate-100 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <p className="text-slate-600">CareerGuide Kenya Headquarters</p>
                <p className="text-slate-500 text-sm">Nairobi, Kenya</p>
                <p className="text-slate-400 text-xs mt-2">Interactive map coming soon</p>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
