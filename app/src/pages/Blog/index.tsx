import { useState } from 'react';
import { Calendar, Clock, User, ArrowRight, BookOpen, TrendingUp, Lightbulb, Briefcase } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';

import type { Page } from '@/App';

interface BlogPageProps {
  navigateTo: (page: Page, careerId?: string) => void;
}

export function BlogPage({ navigateTo }: BlogPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Career Tips', 'Industry Insights', 'Student Success', 'KUCCPS', 'Technology', 'Healthcare'];

  const featuredPost = {
    title: 'Top 10 In-Demand Careers in Kenya for 2024',
    excerpt: 'Discover the careers with the highest growth potential and salary prospects in Kenya\'s evolving job market. From technology to healthcare, we explore the opportunities awaiting KCSE graduates.',
    image: 'featured',
    category: 'Industry Insights',
    author: 'Dr. Sarah Kimani',
    date: 'January 15, 2024',
    readTime: '8 min read',
  };

  const blogPosts = [
    {
      title: 'How to Choose the Right University Course',
      excerpt: 'A comprehensive guide to selecting a course that aligns with your interests, abilities, and career goals.',
      category: 'Career Tips',
      author: 'James Ochieng',
      date: 'January 12, 2024',
      readTime: '6 min read',
    },
    {
      title: 'Software Engineering: Is It Right for You?',
      excerpt: 'Explore what it takes to succeed in software engineering and the opportunities available in Kenya\'s growing tech sector.',
      category: 'Technology',
      author: 'Michael Mutua',
      date: 'January 10, 2024',
      readTime: '7 min read',
    },
    {
      title: 'From KCSE to Medical School: A Student\'s Journey',
      excerpt: 'Follow Mary\'s inspiring journey from scoring an A in KCSE to pursuing medicine at the University of Nairobi.',
      category: 'Student Success',
      author: 'Mary Wanjiku',
      date: 'January 8, 2024',
      readTime: '5 min read',
    },
    {
      title: 'Understanding KUCCPS Cluster Points: A Complete Guide',
      excerpt: 'Everything you need to know about calculating cluster points and maximizing your chances of getting your dream course.',
      category: 'KUCCPS',
      author: 'Grace Wanjiku',
      date: 'January 5, 2024',
      readTime: '10 min read',
    },
    {
      title: 'The Future of Healthcare Careers in Kenya',
      excerpt: 'An in-depth look at the growing demand for healthcare professionals and the opportunities for aspiring medical students.',
      category: 'Healthcare',
      author: 'Dr. Sarah Kimani',
      date: 'January 3, 2024',
      readTime: '8 min read',
    },
    {
      title: '5 Skills Every Graduate Needs in 2024',
      excerpt: 'Beyond your degree, these essential skills will help you stand out in the competitive job market.',
      category: 'Career Tips',
      author: 'James Ochieng',
      date: 'December 28, 2023',
      readTime: '5 min read',
    },
    {
      title: 'Agriculture: The Untapped Goldmine for Kenyan Youth',
      excerpt: 'Why agriculture is becoming an attractive career option and the innovative opportunities in agribusiness.',
      category: 'Industry Insights',
      author: 'Peter Ochieng',
      date: 'December 25, 2023',
      readTime: '7 min read',
    },
    {
      title: 'My Experience with CareerGuide Kenya',
      excerpt: 'How one student used our platform to discover their perfect career path and secure placement at their dream university.',
      category: 'Student Success',
      author: 'John Kamau',
      date: 'December 20, 2023',
      readTime: '4 min read',
    },
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const quickTips = [
    {
      icon: <Lightbulb className="w-5 h-5" />,
      title: 'Start Early',
      tip: 'Begin researching careers in Form 3 to have enough time for informed decisions.',
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      title: 'Follow Market Trends',
      tip: 'Choose careers with growing demand to ensure better job prospects after graduation.',
    },
    {
      icon: <Briefcase className="w-5 h-5" />,
      title: 'Gain Experience',
      tip: 'Look for internships and volunteer opportunities in your field of interest.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="secondary" className="mb-4">Career Blog</Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              Career{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Insights
              </span>
            </h1>
            <p className="text-lg text-slate-600 mb-8">
              Expert advice, student success stories, and industry insights to help you 
              make informed decisions about your future career.
            </p>

            {/* Search */}
            <div className="max-w-xl mx-auto relative">
              <BookOpen className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 py-6 text-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="hover:shadow-xl transition-shadow overflow-hidden">
            <div className="grid lg:grid-cols-2">
              <div className="h-64 lg:h-auto bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                <div className="text-center text-white p-8">
                  <TrendingUp className="w-16 h-16 mx-auto mb-4 opacity-80" />
                  <p className="text-2xl font-bold">Featured Article</p>
                </div>
              </div>
              <CardContent className="p-8">
                <Badge className="mb-4">{featuredPost.category}</Badge>
                <h2 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-4">
                  {featuredPost.title}
                </h2>
                <p className="text-slate-600 mb-6">{featuredPost.excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-slate-500 mb-6">
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    {featuredPost.author}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {featuredPost.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {featuredPost.readTime}
                  </div>
                </div>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  Read Article
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </div>
          </Card>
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

      {/* Blog Posts Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow flex flex-col">
                <CardContent className="p-6 flex flex-col flex-grow">
                  <Badge variant="secondary" className="w-fit mb-4">{post.category}</Badge>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-slate-600 text-sm mb-4 line-clamp-3 flex-grow">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-3 text-xs text-slate-500 mb-4">
                    <div className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      {post.author}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {post.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </div>
                  </div>
                  <Button variant="ghost" className="w-full justify-between group">
                    Read More
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500">No articles found matching your criteria</p>
            </div>
          )}
        </div>
      </section>

      {/* Quick Tips Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Badge variant="secondary" className="mb-4">Quick Tips</Badge>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Career Advice at a Glance
            </h2>
            <p className="text-slate-600">
              Essential tips to help you navigate your career journey
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {quickTips.map((tip, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mx-auto mb-4">
                    {tip.icon}
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">{tip.title}</h3>
                  <p className="text-slate-600 text-sm">{tip.tip}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold mb-4">
                Subscribe to Our Newsletter
              </h2>
              <p className="text-blue-100 mb-6 max-w-xl mx-auto">
                Get the latest career tips, industry insights, and KUCCPS updates 
                delivered straight to your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                />
                <Button className="bg-white text-blue-600 hover:bg-blue-50">
                  Subscribe
                </Button>
              </div>
              <p className="text-blue-200 text-sm mt-4">
                No spam, unsubscribe anytime. We respect your privacy.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Discover Your Career Path?
          </h2>
          <p className="text-slate-400 mb-8 max-w-xl mx-auto">
            Take our free psychometric assessments and get personalized career 
            recommendations based on your unique profile.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button 
              onClick={() => navigateTo('register')} 
              size="lg"
              className="bg-blue-600 hover:bg-blue-700"
            >
              Get Started
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => navigateTo('careers')}
              className="border-slate-600 text-white hover:bg-slate-800"
            >
              Explore Careers
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
