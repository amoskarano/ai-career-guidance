import { useState } from 'react';
import { Search, ChevronDown, ChevronUp, HelpCircle, MessageCircle, BookOpen } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';

import type { Page } from '@/App';

interface FAQPageProps {
  navigateTo: (page: Page, careerId?: string) => void;
}

export function FAQPage({ navigateTo }: FAQPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [openItems, setOpenItems] = useState<number[]>([0]);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'General', 'Assessments', 'Results', 'KUCCPS', 'Account'];

  const faqItems = [
    {
      category: 'General',
      question: 'What is CareerGuide Kenya?',
      answer: 'CareerGuide Kenya is an AI-powered career guidance platform designed specifically for Kenyan secondary school graduates. We combine psychometric assessments (Big Five and RIASEC) with KUCCPS data to provide personalized career recommendations based on your personality, interests, and academic performance.',
    },
    {
      category: 'General',
      question: 'Is CareerGuide Kenya free to use?',
      answer: 'Yes! Our basic career assessment and recommendations are completely free for all Kenyan students. We believe every student deserves access to quality career guidance regardless of their financial background.',
    },
    {
      category: 'General',
      question: 'Who can use CareerGuide Kenya?',
      answer: 'CareerGuide Kenya is designed for Kenyan secondary school students, particularly those who have completed or are about to complete their KCSE examinations. However, anyone interested in exploring career options in Kenya can use our platform.',
    },
    {
      category: 'Assessments',
      question: 'How long do the assessments take?',
      answer: 'The complete assessment takes about 20-30 minutes. The Big Five Inventory has 44 questions and takes approximately 10-15 minutes, while the RIASEC assessment has 48 questions and takes about 10-15 minutes. You can pause and resume at any time.',
    },
    {
      category: 'Assessments',
      question: 'Can I retake the assessments?',
      answer: 'Yes, you can retake the assessments as many times as you like. This is useful if you want to see how your results might change over time or if you feel your initial responses didn\'t accurately reflect your personality.',
    },
    {
      category: 'Assessments',
      question: 'Are the assessments scientifically validated?',
      answer: 'Yes! We use internationally recognized and scientifically validated psychometric tools. The Big Five Inventory (BFI) and Holland\'s RIASEC model are among the most widely used and researched personality and career interest assessments in the world.',
    },
    {
      category: 'Assessments',
      question: 'What if I don\'t understand a question?',
      answer: 'Answer based on your first instinct - there are no right or wrong answers. The assessments are designed to understand your natural preferences and tendencies. If you\'re unsure, think about how you typically behave or feel in similar situations.',
    },
    {
      category: 'Results',
      question: 'How are career recommendations generated?',
      answer: 'Our AI engine analyzes your Big Five personality scores, RIASEC interest profile, and KCSE grades to match you with careers that align with your unique profile. We consider factors like personality fit, interest alignment, academic requirements, and market demand.',
    },
    {
      category: 'Results',
      question: 'What does the match percentage mean?',
      answer: 'The match percentage (0-100%) indicates how well a particular career aligns with your personality, interests, and academic profile. Higher percentages suggest a stronger fit. We recommend considering careers with match scores of 70% or higher.',
    },
    {
      category: 'Results',
      question: 'Can I save my career recommendations?',
      answer: 'Yes! When you create an account, you can save careers that interest you for future reference. Saved careers are stored in your dashboard and can be accessed anytime.',
    },
    {
      category: 'Results',
      question: 'How accurate are the recommendations?',
      answer: 'Our recommendations are based on scientifically validated assessments and comprehensive career data. While no assessment can predict career success with 100% certainty, our system provides highly personalized guidance based on established psychological and career development theories.',
    },
    {
      category: 'KUCCPS',
      question: 'How do I calculate my cluster points?',
      answer: 'Use our built-in cluster point calculator! Simply enter your KCSE grades for each subject, and we\'ll automatically calculate your cluster points for all 23 KUCCPS clusters using the official KUCCPS formula.',
    },
    {
      category: 'KUCCPS',
      question: 'What are the 23 KUCCPS clusters?',
      answer: 'KUCCPS organizes courses into 23 clusters based on subject requirements. Each cluster represents a group of related courses. For example, Cluster 2 includes Engineering courses, while Cluster 3 includes Health Sciences. You can view all clusters in our KUCCPS Guide.',
    },
    {
      category: 'KUCCPS',
      question: 'Does CareerGuide Kenya handle KUCCPS applications?',
      answer: 'No, we don\'t handle KUCCPS applications directly. We provide guidance and help you understand which courses you qualify for, but you\'ll need to apply through the official KUCCPS portal at students.kuccps.net.',
    },
    {
      category: 'KUCCPS',
      question: 'How often is the career database updated?',
      answer: 'We regularly update our career database to reflect current market conditions, salary information, and KUCCPS course offerings. We aim to provide the most accurate and up-to-date information possible.',
    },
    {
      category: 'Account',
      question: 'Do I need to create an account?',
      answer: 'While you can browse careers without an account, you\'ll need to create one to take the assessments, save your results, and receive personalized recommendations. Creating an account is free and only takes a minute.',
    },
    {
      category: 'Account',
      question: 'How do I reset my password?',
      answer: 'Click on the "Forgot Password" link on the login page, enter your email address, and we\'ll send you instructions to reset your password. If you don\'t receive the email, check your spam folder.',
    },
    {
      category: 'Account',
      question: 'Is my data secure?',
      answer: 'Yes, we take data security very seriously. Your personal information and assessment results are encrypted and stored securely. We never share your data with third parties without your consent.',
    },
    {
      category: 'Account',
      question: 'Can I delete my account?',
      answer: 'Yes, you can delete your account at any time. Contact our support team and we\'ll help you with the account deletion process. Please note that this action is irreversible.',
    },
  ];

  const filteredItems = faqItems.filter(item => {
    const matchesSearch = item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="secondary" className="mb-4">FAQ</Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              Frequently Asked{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Questions
              </span>
            </h1>
            <p className="text-lg text-slate-600 mb-8">
              Find answers to common questions about CareerGuide Kenya, our assessments, 
              and how to use the platform.
            </p>

            {/* Search */}
            <div className="max-w-xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <Input
                type="text"
                placeholder="Search for answers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 py-6 text-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? 'bg-blue-600 hover:bg-blue-700' : ''}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Items */}
      <section className="py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {filteredItems.map((item, index) => (
              <Card key={index} className="overflow-hidden">
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full p-6 flex items-start justify-between text-left hover:bg-slate-50 transition-colors"
                >
                  <div className="flex-1 pr-4">
                    <Badge variant="secondary" className="mb-2">{item.category}</Badge>
                    <h3 className="text-lg font-semibold text-slate-900">{item.question}</h3>
                  </div>
                  {openItems.includes(index) ? (
                    <ChevronUp className="w-5 h-5 text-slate-400 flex-shrink-0 mt-6" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0 mt-6" />
                  )}
                </button>
                {openItems.includes(index) && (
                  <CardContent className="pt-0 pb-6 px-6">
                    <div className="pt-4 border-t border-slate-100">
                      <p className="text-slate-600">{item.answer}</p>
                    </div>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <HelpCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500 mb-2">No questions found matching your search</p>
              <p className="text-slate-400 text-sm">Try different keywords or browse all categories</p>
            </div>
          )}
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-2xl font-bold mb-4">
                    Still Have Questions?
                  </h2>
                  <p className="text-blue-100 mb-6">
                    Can\'t find what you\'re looking for? Our support team is here to help 
                    you with any questions or concerns.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Button 
                      onClick={() => navigateTo('contact')}
                      className="bg-white text-blue-600 hover:bg-blue-50"
                    >
                      <MessageCircle className="w-5 h-5 mr-2" />
                      Contact Us
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => navigateTo('support')}
                      className="border-white/30 text-white hover:bg-white/10"
                    >
                      <BookOpen className="w-5 h-5 mr-2" />
                      Support Center
                    </Button>
                  </div>
                </div>
                <div className="hidden md:flex justify-center">
                  <div className="w-32 h-32 bg-white/10 rounded-full flex items-center justify-center">
                    <HelpCircle className="w-16 h-16 text-white/80" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Explore More
            </h2>
            <p className="text-slate-600">
              Check out these resources to learn more about CareerGuide Kenya
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigateTo('how-it-works')}>
              <CardContent className="p-6 text-center">
                <BookOpen className="w-10 h-10 text-blue-600 mx-auto mb-4" />
                <h3 className="font-semibold text-slate-900 mb-2">How It Works</h3>
                <p className="text-slate-600 text-sm">Learn about our 4-step process to finding your perfect career</p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigateTo('kuccps-guide')}>
              <CardContent className="p-6 text-center">
                <HelpCircle className="w-10 h-10 text-green-600 mx-auto mb-4" />
                <h3 className="font-semibold text-slate-900 mb-2">KUCCPS Guide</h3>
                <p className="text-slate-600 text-sm">Everything you need to know about KUCCPS and cluster points</p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigateTo('blog')}>
              <CardContent className="p-6 text-center">
                <MessageCircle className="w-10 h-10 text-purple-600 mx-auto mb-4" />
                <h3 className="font-semibold text-slate-900 mb-2">Career Blog</h3>
                <p className="text-slate-600 text-sm">Read articles about careers, success stories, and industry insights</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
