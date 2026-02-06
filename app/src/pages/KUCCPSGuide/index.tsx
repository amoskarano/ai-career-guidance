import { GraduationCap, Calculator, BookOpen, CheckCircle, AlertCircle, ExternalLink } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

import type { Page } from '@/App';

interface KUCCPSGuidePageProps {
  navigateTo: (page: Page, careerId?: string) => void;
}

export function KUCCPSGuidePage({ navigateTo }: KUCCPSGuidePageProps) {
  const gradePoints = [
    { grade: 'A', points: 12 },
    { grade: 'A-', points: 11 },
    { grade: 'B+', points: 10 },
    { grade: 'B', points: 9 },
    { grade: 'B-', points: 8 },
    { grade: 'C+', points: 7 },
    { grade: 'C', points: 6 },
    { grade: 'C-', points: 5 },
    { grade: 'D+', points: 4 },
    { grade: 'D', points: 3 },
    { grade: 'D-', points: 2 },
    { grade: 'E', points: 1 },
  ];

  const clusters = [
    { number: 1, name: 'Architecture & Building Science', subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology/Geography'] },
    { number: 2, name: 'Engineering & Technology', subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology/Geography'] },
    { number: 3, name: 'Health Sciences & Medicine', subjects: ['Biology', 'Chemistry', 'Mathematics/Physics', 'English/Kiswahili'] },
    { number: 4, name: 'Computer Science & IT', subjects: ['Mathematics', 'Physics', 'Any Science', 'Any Other'] },
    { number: 5, name: 'Agriculture & Environmental Science', subjects: ['Biology', 'Chemistry', 'Mathematics/Physics', 'Agriculture/Geography'] },
    { number: 6, name: 'Science & Mathematics', subjects: ['Mathematics', 'Any Science', 'Any Science', 'Any Other'] },
    { number: 7, name: 'Veterinary Medicine & Animal Health', subjects: ['Biology', 'Chemistry', 'Mathematics/Physics', 'Agriculture/Geography'] },
    { number: 8, name: 'Business & Commerce', subjects: ['Mathematics', 'English', 'Any Science', 'Any Other'] },
    { number: 9, name: 'Law & Legal Studies', subjects: ['English', 'Kiswahili', 'Any Humanity', 'Any Other'] },
    { number: 10, name: 'Education (Science)', subjects: ['Mathematics', 'Any Science', 'Any Science', 'Any Other'] },
    { number: 11, name: 'Education (Arts)', subjects: ['English', 'Any Humanity', 'Any Science', 'Any Other'] },
    { number: 12, name: 'Business Information Technology', subjects: ['Mathematics', 'Any Science', 'Any Science', 'Any Other'] },
    { number: 13, name: 'Hospitality & Tourism', subjects: ['Any Humanity', 'Any Humanity', 'Any Science', 'Any Other'] },
    { number: 14, name: 'Journalism & Media Studies', subjects: ['English', 'Any Science', 'Any Humanity', 'Any Other'] },
    { number: 15, name: 'Languages & Linguistics', subjects: ['English', 'Kiswahili', 'Any Humanity', 'Any Other'] },
    { number: 16, name: 'Economics & Statistics', subjects: ['Mathematics', 'Any Science', 'Any Humanity', 'Any Other'] },
    { number: 17, name: 'Geography & Earth Sciences', subjects: ['Geography', 'Any Science', 'Any Humanity', 'Any Other'] },
    { number: 18, name: 'Applied Sciences', subjects: ['Mathematics', 'Any Science', 'Any Humanity', 'Any Other'] },
    { number: 19, name: 'Social Sciences & Humanities', subjects: ['Any Humanity', 'Any Humanity', 'Any Humanity', 'Any Other'] },
    { number: 20, name: 'Design & Creative Arts', subjects: ['Any Science', 'Any Science', 'Any Humanity', 'Any Other'] },
    { number: 21, name: 'Pharmacy & Pharmaceutical Sciences', subjects: ['Biology', 'Chemistry', 'Mathematics/Physics', 'English'] },
    { number: 22, name: 'Nursing & Midwifery', subjects: ['Biology', 'Chemistry', 'Mathematics/Physics', 'English'] },
    { number: 23, name: 'Medical Laboratory Sciences', subjects: ['Biology', 'Chemistry', 'Mathematics/Physics', 'English'] },
  ];

  const importantDates = [
    { event: 'KUCCPS Application Opens', date: 'May 2024', status: 'upcoming' },
    { event: 'Deadline for Course Applications', date: 'June 2024', status: 'upcoming' },
    { event: 'First Revision of Choices', date: 'July 2024', status: 'upcoming' },
    { event: 'Second Revision of Choices', date: 'August 2024', status: 'upcoming' },
    { event: 'Placement Results Released', date: 'September 2024', status: 'upcoming' },
  ];

  const steps = [
    {
      title: 'Check Your KCSE Results',
      description: 'Ensure you have your KCSE result slip with all subject grades.',
    },
    {
      title: 'Calculate Your Cluster Points',
      description: 'Use our cluster point calculator to determine which courses you qualify for.',
    },
    {
      title: 'Research Available Courses',
      description: 'Browse through the 23 clusters and identify courses that match your interests.',
    },
    {
      title: 'Apply on KUCCPS Portal',
      description: 'Visit the official KUCCPS website and submit your course choices.',
    },
    {
      title: 'Wait for Placement',
      description: 'KUCCPS will process applications and release placement results.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="secondary" className="mb-4">Resource</Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              KUCCPS{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Guide
              </span>
            </h1>
            <p className="text-lg text-slate-600 mb-8">
              Everything you need to know about the Kenya Universities and Colleges 
              Central Placement Service (KUCCPS) and how to secure your place in university.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button onClick={() => navigateTo('academic')} className="bg-blue-600 hover:bg-blue-700">
                <Calculator className="w-5 h-5 mr-2" />
                Calculate Cluster Points
              </Button>
              <Button variant="outline" onClick={() => window.open('https://students.kuccps.net', '_blank')}>
                <ExternalLink className="w-5 h-5 mr-2" />
                Visit KUCCPS Portal
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* What is KUCCPS */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="secondary" className="mb-4">About KUCCPS</Badge>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                What is KUCCPS?
              </h2>
              <p className="text-slate-600 mb-6">
                The Kenya Universities and Colleges Central Placement Service (KUCCPS) is a 
                State Corporation established under the Universities Act 2012. Its mandate is 
                to coordinate the placement of government-sponsored students to universities 
                and colleges in Kenya.
              </p>
              <div className="space-y-4">
                {[
                  'Places KCSE graduates in universities and colleges',
                  'Sets minimum entry requirements for courses',
                  'Manages the online application system',
                  'Publishes cut-off points for each course',
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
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
                      <h3 className="text-xl font-bold text-slate-900">Did You Know?</h3>
                      <p className="text-slate-500">KUCCPS Facts</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center p-4 bg-slate-50 rounded-lg">
                      <div className="text-3xl font-bold text-blue-600">23</div>
                      <div className="text-sm text-slate-600">Course Clusters</div>
                    </div>
                    <div className="text-center p-4 bg-slate-50 rounded-lg">
                      <div className="text-3xl font-bold text-blue-600">200+</div>
                      <div className="text-sm text-slate-600">Degree Programs</div>
                    </div>
                    <div className="text-center p-4 bg-slate-50 rounded-lg">
                      <div className="text-3xl font-bold text-blue-600">70+</div>
                      <div className="text-sm text-slate-600">Institutions</div>
                    </div>
                    <div className="text-center p-4 bg-slate-50 rounded-lg">
                      <div className="text-3xl font-bold text-blue-600">100K+</div>
                      <div className="text-sm text-slate-600">Students Placed</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Grade Points Table */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Badge variant="secondary" className="mb-4">Grade Points</Badge>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              KCSE Grade Points System
            </h2>
            <p className="text-slate-600">
              KUCCPS uses a 12-point grading system to calculate cluster points
            </p>
          </div>

          <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-4">
            {gradePoints.map((item, index) => (
              <Card key={index} className="text-center hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-slate-900">{item.grade}</div>
                  <div className="text-sm text-blue-600 font-medium">{item.points} pts</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Cluster Points Calculation */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Badge variant="secondary" className="mb-4">Cluster Points</Badge>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              How Cluster Points Are Calculated
            </h2>
            <p className="text-slate-600">
              Each course cluster requires specific subjects. Your best four subjects 
              in the cluster determine your cluster points.
            </p>
          </div>

          <Card className="mb-8">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-xl mx-auto mb-4">
                    1
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">Identify Required Subjects</h3>
                  <p className="text-sm text-slate-600">
                    Each cluster has 4 required subjects for calculating cluster points
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-xl mx-auto mb-4">
                    2
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">Convert Grades to Points</h3>
                  <p className="text-sm text-slate-600">
                    Use the grade points table to convert each grade to its point value
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-xl mx-auto mb-4">
                    3
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">Calculate Total</h3>
                  <p className="text-sm text-slate-600">
                    Sum the points and apply the KUCCPS formula to get weighted cluster points
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="text-center">
            <Button onClick={() => navigateTo('academic')} className="bg-blue-600 hover:bg-blue-700">
              <Calculator className="w-5 h-5 mr-2" />
              Try Our Cluster Point Calculator
            </Button>
          </div>
        </div>
      </section>

      {/* Course Clusters */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Badge variant="secondary" className="mb-4">Course Clusters</Badge>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              The 23 KUCCPS Course Clusters
            </h2>
            <p className="text-slate-600">
              Browse through all available course clusters and their subject requirements
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clusters.map((cluster, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 font-bold flex-shrink-0">
                      {cluster.number}
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-2">{cluster.name}</h3>
                      <div className="flex flex-wrap gap-1">
                        {cluster.subjects.map((subject, sIndex) => (
                          <Badge key={sIndex} variant="outline" className="text-xs">
                            {subject}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Application Steps */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Badge variant="secondary" className="mb-4">Application Process</Badge>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              How to Apply Through KUCCPS
            </h2>
            <p className="text-slate-600">
              Follow these steps to secure your place in university or college
            </p>
          </div>

          <div className="space-y-6">
            {steps.map((step, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-6">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-xl flex-shrink-0">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 mb-2">{step.title}</h3>
                      <p className="text-slate-600">{step.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Important Dates */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Badge variant="secondary" className="mb-4">Important Dates</Badge>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              KUCCPS Calendar 2024
            </h2>
            <p className="text-slate-600">
              Mark these important dates in your calendar
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {importantDates.map((item, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <BookOpen className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">{item.event}</h3>
                      <p className="text-blue-600">{item.date}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <Badge variant="secondary" className="mb-4">Pro Tips</Badge>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Tips for a Successful Application
              </h2>
              <div className="space-y-4">
                {[
                  'Apply early to avoid last-minute technical issues',
                  'Research courses thoroughly before making choices',
                  'Have backup options in case you don\'t meet cut-off points',
                  'Ensure your KCSE results are accurate in the system',
                  'Check your application status regularly',
                  'Be prepared for revision periods',
                ].map((tip, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    </div>
                    <span className="text-slate-700">{tip}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Badge variant="secondary" className="mb-4">Common Mistakes</Badge>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Mistakes to Avoid
              </h2>
              <div className="space-y-4">
                {[
                  'Waiting until the last minute to apply',
                  'Choosing courses without researching requirements',
                  'Not having alternative course options',
                  'Ignoring the cluster point requirements',
                  'Applying for courses you\'re not passionate about',
                  'Not checking application status regularly',
                ].map((mistake, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <AlertCircle className="w-4 h-4 text-red-600" />
                    </div>
                    <span className="text-slate-700">{mistake}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Calculate Your Cluster Points?
          </h2>
          <p className="text-slate-400 mb-8 max-w-xl mx-auto">
            Use our free cluster point calculator to see which courses you qualify for 
            before applying through KUCCPS.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button 
              onClick={() => navigateTo('academic')} 
              size="lg"
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Calculator className="w-5 h-5 mr-2" />
              Calculate Now
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => navigateTo('contact')}
              className="border-slate-600 text-white hover:bg-slate-800"
            >
              Need Help?
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
