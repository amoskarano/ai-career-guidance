import { useState } from 'react';
import { MessageCircle, Mail, Phone, BookOpen, Video, FileText, CheckCircle, Send, User, HelpCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';

import type { Page } from '@/App';

interface SupportPageProps {
  navigateTo: (page: Page, careerId?: string) => void;
}

export function SupportPage({ navigateTo }: SupportPageProps) {
  const [ticketSubmitted, setTicketSubmitted] = useState(false);
  const [ticketData, setTicketData] = useState({
    name: '',
    email: '',
    category: '',
    subject: '',
    message: '',
  });

  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    setTicketSubmitted(true);
    setTimeout(() => {
      setTicketSubmitted(false);
      setTicketData({ name: '', email: '', category: '', subject: '', message: '' });
    }, 3000);
  };

  const supportOptions = [
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: 'Knowledge Base',
      description: 'Browse our comprehensive guides and tutorials',
      action: 'Browse Articles',
      onClick: () => navigateTo('faq'),
      color: 'blue',
    },
    {
      icon: <MessageCircle className="w-8 h-8" />,
      title: 'Live Chat',
      description: 'Chat with our support team in real-time',
      action: 'Start Chat',
      onClick: () => alert('Live chat coming soon!'),
      color: 'green',
    },
    {
      icon: <Mail className="w-8 h-8" />,
      title: 'Email Support',
      description: 'Send us an email and we\'ll respond within 24 hours',
      action: 'Send Email',
      onClick: () => navigateTo('contact'),
      color: 'purple',
    },
    {
      icon: <Phone className="w-8 h-8" />,
      title: 'Phone Support',
      description: 'Call us Mon-Fri, 8am-5pm EAT',
      action: '+254 700 123 456',
      onClick: () => alert('Call us at +254 700 123 456'),
      color: 'orange',
    },
  ];

  const guides = [
    {
      title: 'Getting Started Guide',
      description: 'Learn how to create an account and take your first assessment',
      progress: 0,
      icon: <User className="w-5 h-5" />,
    },
    {
      title: 'Understanding Your Results',
      description: 'How to interpret your personality profile and career matches',
      progress: 0,
      icon: <FileText className="w-5 h-5" />,
    },
    {
      title: 'KUCCPS Application Guide',
      description: 'Step-by-step guide to applying for courses through KUCCPS',
      progress: 0,
      icon: <BookOpen className="w-5 h-5" />,
    },
    {
      title: 'Career Exploration Tips',
      description: 'How to research and compare different career options',
      progress: 0,
      icon: <HelpCircle className="w-5 h-5" />,
    },
  ];

  const commonIssues = [
    {
      title: 'I can\'t log in to my account',
      solution: 'Try resetting your password using the "Forgot Password" link. If you still can\'t access your account, contact our support team.',
    },
    {
      title: 'My assessment progress was lost',
      solution: 'Your progress is automatically saved. Try refreshing the page or logging out and back in. If the issue persists, start the assessment again.',
    },
    {
      title: 'How do I calculate cluster points?',
      solution: 'Go to the KCSE Grades section and enter your grades. Our system will automatically calculate your cluster points for all 23 clusters.',
    },
    {
      title: 'Can I change my answers after submitting?',
      solution: 'Yes! You can retake the assessments as many times as you want. Your latest results will be used for career recommendations.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="secondary" className="mb-4">Support Center</Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              How Can We{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Help You?
              </span>
            </h1>
            <p className="text-lg text-slate-600">
              Find answers, get support, and learn how to make the most of CareerGuide Kenya
            </p>
          </div>
        </div>
      </section>

      {/* Support Options */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {supportOptions.map((option, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className={`w-14 h-14 bg-${option.color}-100 rounded-xl flex items-center justify-center text-${option.color}-600 mx-auto mb-4`}>
                    {option.icon}
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">{option.title}</h3>
                  <p className="text-slate-600 text-sm mb-4">{option.description}</p>
                  <Button variant="outline" size="sm" onClick={option.onClick} className="w-full">
                    {option.action}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Guides Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Badge variant="secondary" className="mb-4">Learning Resources</Badge>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Helpful Guides
            </h2>
            <p className="text-slate-600">
              Step-by-step guides to help you get the most out of CareerGuide Kenya
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {guides.map((guide, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                      {guide.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900 mb-1">{guide.title}</h3>
                      <p className="text-slate-600 text-sm mb-3">{guide.description}</p>
                      <div className="flex items-center gap-2">
                        <Progress value={guide.progress} className="h-2 flex-1" />
                        <span className="text-xs text-slate-500">{guide.progress}%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Common Issues */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Common Issues */}
            <div>
              <Badge variant="secondary" className="mb-4">Quick Fixes</Badge>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Common Issues & Solutions
              </h2>
              <div className="space-y-4">
                {commonIssues.map((issue, index) => (
                  <Card key={index} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-slate-900 mb-2">{issue.title}</h3>
                      <p className="text-slate-600 text-sm">{issue.solution}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Support Ticket Form */}
            <div>
              <Badge variant="secondary" className="mb-4">Submit a Ticket</Badge>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Contact Support
              </h2>

              {ticketSubmitted ? (
                <Card className="bg-green-50 border-green-200">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold text-green-900 mb-2">Ticket Submitted!</h3>
                    <p className="text-green-700">
                      We\'ve received your request and will respond within 24 hours.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardContent className="p-6">
                    <form onSubmit={handleSubmitTicket} className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">
                            Your Name
                          </label>
                          <Input
                            type="text"
                            placeholder="John Doe"
                            value={ticketData.name}
                            onChange={(e) => setTicketData({ ...ticketData, name: e.target.value })}
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">
                            Email Address
                          </label>
                          <Input
                            type="email"
                            placeholder="john@example.com"
                            value={ticketData.email}
                            onChange={(e) => setTicketData({ ...ticketData, email: e.target.value })}
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                          Issue Category
                        </label>
                        <select
                          value={ticketData.category}
                          onChange={(e) => setTicketData({ ...ticketData, category: e.target.value })}
                          className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        >
                          <option value="">Select a category</option>
                          <option value="account">Account Issues</option>
                          <option value="assessment">Assessment Problems</option>
                          <option value="results">Results & Recommendations</option>
                          <option value="technical">Technical Issues</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                          Subject
                        </label>
                        <Input
                          type="text"
                          placeholder="Brief description of your issue"
                          value={ticketData.subject}
                          onChange={(e) => setTicketData({ ...ticketData, subject: e.target.value })}
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                          Description
                        </label>
                        <textarea
                          rows={4}
                          placeholder="Please provide as much detail as possible..."
                          value={ticketData.message}
                          onChange={(e) => setTicketData({ ...ticketData, message: e.target.value })}
                          className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                          required
                        />
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full bg-blue-600 hover:bg-blue-700"
                      >
                        <Send className="w-5 h-5 mr-2" />
                        Submit Ticket
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Video Tutorials Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Badge variant="secondary" className="mb-4">Video Tutorials</Badge>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Learn Visually
            </h2>
            <p className="text-slate-600">
              Watch our video tutorials to learn how to use CareerGuide Kenya
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Getting Started', duration: '3:45' },
              { title: 'Taking Assessments', duration: '5:20' },
              { title: 'Understanding Results', duration: '4:15' },
            ].map((video, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-0">
                  <div className="h-40 bg-slate-200 flex items-center justify-center relative">
                    <Video className="w-12 h-12 text-slate-400" />
                    <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                      {video.duration}
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-slate-900">{video.title}</h3>
                    <p className="text-slate-500 text-sm">Coming soon</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Still Need Help?
          </h2>
          <p className="text-slate-400 mb-8 max-w-xl mx-auto">
            Our support team is available Monday to Friday, 8am to 5pm EAT. 
            We typically respond within 24 hours.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button 
              onClick={() => navigateTo('contact')} 
              size="lg"
              className="bg-blue-600 hover:bg-blue-700"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Contact Us
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => navigateTo('faq')}
              className="border-slate-600 text-white hover:bg-slate-800"
            >
              <HelpCircle className="w-5 h-5 mr-2" />
              Browse FAQ
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
