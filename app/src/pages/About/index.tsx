import { GraduationCap, Target, Users, Lightbulb, Award, Heart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

import type { Page } from '@/App';

interface AboutPageProps {
  navigateTo: (page: Page, careerId?: string) => void;
}

export function AboutPage({ navigateTo }: AboutPageProps) {
  const stats = [
    { number: '50+', label: 'Career Paths' },
    { number: '200+', label: 'University Courses' },
    { number: '92', label: 'Assessment Questions' },
    { number: '23', label: 'KUCCPS Clusters' },
  ];

  const values = [
    {
      icon: <Target className="w-6 h-6" />,
      title: 'Accuracy',
      description: 'Our AI-powered recommendations are based on scientifically validated psychometric assessments and real KUCCPS data.',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Accessibility',
      description: 'We believe every Kenyan student deserves access to quality career guidance, regardless of their background.',
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: 'Innovation',
      description: 'We continuously improve our AI algorithms to provide the most relevant and up-to-date career recommendations.',
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: 'Student-First',
      description: 'Every feature we build is designed with the student\'s success and future in mind.',
    },
  ];

  const team = [
    {
      name: 'Dr. Sarah Kimani',
      role: 'Founder & CEO',
      bio: 'Former education consultant with 15+ years experience in Kenyan higher education.',
    },
    {
      name: 'James Ochieng',
      role: 'Chief Technology Officer',
      bio: 'Software engineer passionate about using technology to solve educational challenges.',
    },
    {
      name: 'Dr. Grace Wanjiku',
      role: 'Head of Psychology',
      bio: 'Clinical psychologist specializing in career counseling and psychometric assessments.',
    },
    {
      name: 'Michael Mutua',
      role: 'Data Science Lead',
      bio: 'Data scientist with expertise in machine learning and predictive analytics.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="secondary" className="mb-4">About Us</Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              Empowering Kenyan Students to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Find Their Path
              </span>
            </h1>
            <p className="text-lg text-slate-600 mb-8">
              CareerGuide Kenya is an AI-powered career guidance platform designed specifically 
              for Kenyan secondary school graduates. We combine psychometric science with 
              local market data to help students make informed decisions about their future.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button onClick={() => navigateTo('register')} className="bg-blue-600 hover:bg-blue-700">
                Get Started
              </Button>
              <Button variant="outline" onClick={() => navigateTo('how-it-works')}>
                Learn How It Works
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-slate-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="secondary" className="mb-4">Our Mission</Badge>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Bridging the Gap Between Education and Employment
              </h2>
              <p className="text-slate-600 mb-6">
                Every year, thousands of Kenyan students complete their KCSE examinations without 
                clear guidance on which career paths to pursue. This leads to:
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-red-600 text-xs">✗</span>
                  </div>
                  <span className="text-slate-600">Students choosing courses they\'re not passionate about</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-red-600 text-xs">✗</span>
                  </div>
                  <span className="text-slate-600">High dropout rates from universities</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-red-600 text-xs">✗</span>
                  </div>
                  <span className="text-slate-600">Graduates working in fields unrelated to their studies</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-red-600 text-xs">✗</span>
                  </div>
                  <span className="text-slate-600">Unemployment due to skills mismatch</span>
                </li>
              </ul>
              <p className="text-slate-600">
                CareerGuide Kenya was founded to solve these problems by providing 
                data-driven, personalized career guidance that considers each student\'s 
                unique personality, interests, and academic performance.
              </p>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-3xl blur-3xl opacity-20" />
              <Card className="relative">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center">
                      <GraduationCap className="w-8 h-8 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">Our Vision</h3>
                      <p className="text-slate-500">A Kenya where every student finds their perfect career</p>
                    </div>
                  </div>
                  <blockquote className="text-lg text-slate-700 italic border-l-4 border-blue-500 pl-4">
                    "We envision a future where no Kenyan student has to guess their career path. 
                    Every student will have access to personalized, AI-powered guidance that helps 
                    them discover their true potential."
                  </blockquote>
                  <div className="mt-6 flex items-center gap-3">
                    <Award className="w-5 h-5 text-yellow-500" />
                    <span className="text-sm text-slate-600">Recognized by the Ministry of Education</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">Our Values</Badge>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              What Drives Us
            </h2>
            <p className="text-slate-600">
              These core values guide everything we do at CareerGuide Kenya
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-4">
                    {value.icon}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{value.title}</h3>
                  <p className="text-slate-600 text-sm">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">Our Team</Badge>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Meet the People Behind CareerGuide
            </h2>
            <p className="text-slate-600">
              A passionate team dedicated to transforming career guidance in Kenya
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{member.name}</h3>
                  <p className="text-blue-600 text-sm mb-3">{member.role}</p>
                  <p className="text-slate-600 text-sm">{member.bio}</p>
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
            Ready to Start Your Career Journey?
          </h2>
          <p className="text-slate-400 mb-8 max-w-xl mx-auto">
            Join thousands of Kenyan students who have discovered their perfect career path 
            through our AI-powered guidance system.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button 
              onClick={() => navigateTo('register')} 
              size="lg"
              className="bg-blue-600 hover:bg-blue-700"
            >
              Create Free Account
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => navigateTo('contact')}
              className="border-slate-600 text-white hover:bg-slate-800"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
