import { Brain, GraduationCap, BarChart3, Briefcase, CheckCircle, ArrowRight, Star, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

import type { Page } from '@/App';

interface HowItWorksPageProps {
  navigateTo: (page: Page, careerId?: string) => void;
}

export function HowItWorksPage({ navigateTo }: HowItWorksPageProps) {
  const steps = [
    {
      number: '01',
      icon: <Brain className="w-8 h-8" />,
      title: 'Take Psychometric Assessments',
      description: 'Complete our scientifically-backed Big Five (44 questions) and RIASEC (48 questions) assessments to understand your personality and interests.',
      duration: '15-20 minutes',
      features: [
        'Big Five Personality Inventory',
        'Holland\'s RIASEC Interest Assessment',
        'Progress saved automatically',
        'Can pause and resume anytime',
      ],
    },
    {
      number: '02',
      icon: <GraduationCap className="w-8 h-8" />,
      title: 'Enter Your KCSE Grades',
      description: 'Input your KCSE subject grades to calculate your KUCCPS cluster points and determine eligible courses.',
      duration: '5-10 minutes',
      features: [
        'All KCSE subjects supported',
        'Automatic cluster point calculation',
        'KUCCPS formula compliant',
        'See eligible clusters instantly',
      ],
    },
    {
      number: '03',
      icon: <BarChart3 className="w-8 h-8" />,
      title: 'AI Analyzes Your Profile',
      description: 'Our AI engine combines your personality, interests, and academic performance to generate personalized recommendations.',
      duration: 'Instant',
      features: [
        'Advanced matching algorithm',
        'Considers 50+ career factors',
        'Market demand analysis',
        'Salary projections included',
      ],
    },
    {
      number: '04',
      icon: <Briefcase className="w-8 h-8" />,
      title: 'Get Career Recommendations',
      description: 'Receive a ranked list of career paths with detailed explanations, required courses, and development plans.',
      duration: 'Review at your pace',
      features: [
        'Top 5 personalized matches',
        'Match percentage scores',
        'Detailed career insights',
        'Course recommendations',
      ],
    },
  ];

  const assessmentDetails = [
    {
      name: 'Big Five Inventory',
      questions: 44,
      traits: ['Openness', 'Conscientiousness', 'Extraversion', 'Agreeableness', 'Neuroticism'],
      color: 'blue',
    },
    {
      name: 'RIASEC Assessment',
      questions: 48,
      traits: ['Realistic', 'Investigative', 'Artistic', 'Social', 'Enterprising', 'Conventional'],
      color: 'green',
    },
  ];

  const testimonials = [
    {
      quote: 'CareerGuide helped me discover that Software Engineering was the perfect fit for my personality. I\'m now in my second year at University of Nairobi!',
      author: 'John Kamau',
      role: 'Computer Science Student',
      rating: 5,
    },
    {
      quote: 'I was confused about which course to apply for. The assessments showed me I had strong social traits, and now I\'m studying Nursing at Kenyatta University.',
      author: 'Mary Wanjiku',
      role: 'Nursing Student',
      rating: 5,
    },
    {
      quote: 'The KUCCPS cluster point calculator saved me so much time. I could instantly see which courses I was eligible for.',
      author: 'Peter Ochieng',
      role: 'Engineering Student',
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="secondary" className="mb-4">How It Works</Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              Your Journey to the{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Perfect Career
              </span>
            </h1>
            <p className="text-lg text-slate-600 mb-8">
              Our simple 4-step process uses AI and psychometric science to help you 
              discover career paths that match your unique personality and abilities.
            </p>
            <Button onClick={() => navigateTo('register')} className="bg-blue-600 hover:bg-blue-700" size="lg">
              Start Your Assessment
            </Button>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-8">
                    <div className="grid lg:grid-cols-12 gap-8 items-center">
                      {/* Number & Icon */}
                      <div className="lg:col-span-2 flex flex-col items-center">
                        <div className="text-5xl font-bold text-blue-100 mb-4">{step.number}</div>
                        <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600">
                          {step.icon}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="lg:col-span-7">
                        <h3 className="text-2xl font-bold text-slate-900 mb-3">{step.title}</h3>
                        <p className="text-slate-600 mb-4">{step.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {step.features.map((feature, fIndex) => (
                            <Badge key={fIndex} variant="secondary" className="flex items-center gap-1">
                              <CheckCircle className="w-3 h-3" />
                              {feature}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Duration */}
                      <div className="lg:col-span-3 text-center lg:text-right">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
                          <span>⏱️</span>
                          {step.duration}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Arrow between steps */}
                {index < steps.length - 1 && (
                  <div className="flex justify-center my-8">
                    <ArrowRight className="w-8 h-8 text-slate-300 rotate-90 lg:rotate-0" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Assessment Details Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">Our Assessments</Badge>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Scientifically Validated Tools
            </h2>
            <p className="text-slate-600">
              We use internationally recognized psychometric assessments that have been 
              proven to predict career success
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {assessmentDetails.map((assessment, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-14 h-14 bg-${assessment.color}-100 rounded-2xl flex items-center justify-center`}>
                      <Brain className={`w-7 h-7 text-${assessment.color}-600`} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">{assessment.name}</h3>
                      <p className="text-slate-500">{assessment.questions} questions</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <p className="text-sm text-slate-600 font-medium">Measures:</p>
                    <div className="flex flex-wrap gap-2">
                      {assessment.traits.map((trait, tIndex) => (
                        <Badge key={tIndex} variant="outline">{trait}</Badge>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6">
                    <div className="flex justify-between text-sm text-slate-600 mb-2">
                      <span>Completion</span>
                      <span>0%</span>
                    </div>
                    <Progress value={0} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Report Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="secondary" className="mb-4">Sample Report</Badge>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                What You\'ll Receive
              </h2>
              <p className="text-slate-600 mb-8">
                After completing the assessments, you\'ll receive a comprehensive career 
                report that includes:
              </p>

              <ul className="space-y-4">
                {[
                  'Top 5 career matches with compatibility scores',
                  'Detailed personality profile analysis',
                  'RIASEC interest profile visualization',
                  'Recommended courses and universities',
                  'Career pathway and development plan',
                  'Market demand and salary insights',
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    </div>
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>

              <Button 
                onClick={() => navigateTo('register')} 
                className="mt-8 bg-blue-600 hover:bg-blue-700"
              >
                Get Your Free Report
              </Button>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-3xl blur-3xl opacity-20" />
              <Card className="relative">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h4 className="font-bold text-slate-900">Software Engineer</h4>
                      <p className="text-sm text-slate-500">Technology Sector</p>
                    </div>
                    <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                      92%
                    </div>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-600">Match Score</span>
                        <span className="font-medium">92%</span>
                      </div>
                      <Progress value={92} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-600">Market Demand</span>
                        <span className="font-medium text-green-600">High</span>
                      </div>
                      <Progress value={85} className="h-2" />
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-lg">
                    <p className="text-sm text-slate-600">
                      <span className="font-medium">Why this matches you:</span> Your high 
                      investigative score (85%) and strong problem-solving skills make you 
                      an excellent fit for software engineering.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">Testimonials</Badge>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Success Stories
            </h2>
            <p className="text-slate-600">
              Hear from students who found their perfect career path with CareerGuide
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <p className="text-slate-700 mb-6 italic">"{testimonial.quote}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                      {testimonial.author.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">{testimonial.author}</p>
                      <p className="text-sm text-slate-500">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Teaser */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Users className="w-12 h-12 text-blue-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-slate-900 mb-4">
            Have Questions?
          </h2>
          <p className="text-slate-600 mb-6">
            Check out our frequently asked questions or contact our support team
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button variant="outline" onClick={() => navigateTo('faq')}>
              View FAQ
            </Button>
            <Button variant="outline" onClick={() => navigateTo('support')}>
              Contact Support
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Discover Your Career Path?
          </h2>
          <p className="text-slate-400 mb-8 max-w-xl mx-auto">
            It only takes 20-30 minutes to complete the assessments and receive 
            your personalized career recommendations.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button 
              onClick={() => navigateTo('register')} 
              size="lg"
              className="bg-blue-600 hover:bg-blue-700"
            >
              Get Started for Free
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => navigateTo('careers')}
              className="border-slate-600 text-white hover:bg-slate-800"
            >
              Explore Careers First
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
