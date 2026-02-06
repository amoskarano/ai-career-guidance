import { useState, useEffect } from 'react';
import { 
  GraduationCap, 
  Brain, 
  Briefcase, 
  BarChart3, 
  Menu, 
  ChevronRight,
  CheckCircle,
  BookOpen,
  Target,
  Award,
  Users,
  TrendingUp,
  User
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useAuthStore, useAssessmentStore, useProfileStore, useRecommendationsStore } from '@/store';
import { bigFiveQuestions, calculateBigFiveScores } from '@/data/bigFiveQuestions';
import { riasecQuestions, calculateRIASECScores, getHollandCode } from '@/data/riasecQuestions';
import { kcseSubjects as kcseSubjectList, gradeOptions, calculateAllClusterPoints, getEligibleClusters } from '@/data/kuccpsData';
import { careers, searchCareers, getAllSectors, getCoursesForCareer } from '@/data/careersData';
import { generateCareerRecommendations, generateDecisionTree, generateProfileSummary, generateDevelopmentAreas } from '@/services/aiService';
import { DecisionTreeVisualizer } from '@/components/visualizations/DecisionTreeVisualizer';
import { RIASECChart } from '@/components/visualizations/RIASECChart';
import { BigFiveChart } from '@/components/visualizations/BigFiveChart';
import { CareerCard } from '@/components/career/CareerCard';
import { RecommendationCard } from '@/components/career/RecommendationCard';
import { CourseMatcher } from '@/components/career/CourseMatcher';
import { cn } from '@/lib/utils';

// Import new pages
import { AboutPage } from '@/pages/About';
import { HowItWorksPage } from '@/pages/HowItWorks';
import { ContactPage } from '@/pages/Contact';
import { KUCCPSGuidePage } from '@/pages/KUCCPSGuide';
import { BlogPage } from '@/pages/Blog';
import { FAQPage } from '@/pages/FAQ';
import { SupportPage } from '@/pages/Support';

// Type definitions for component props
export type Page = 'landing' | 'login' | 'register' | 'dashboard' | 'assessment' | 'academic' | 'results' | 'careers' | 'career-detail' | 'about' | 'how-it-works' | 'contact' | 'kuccps-guide' | 'blog' | 'faq' | 'support';

// Main App Component
function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [selectedCareerId, setSelectedCareerId] = useState<string | null>(null);
  const { isAuthenticated, login, logout } = useAuthStore();

  // Auto-redirect to dashboard if authenticated
  useEffect(() => {
    if (isAuthenticated && currentPage === 'landing') {
      setCurrentPage('dashboard');
    }
  }, [isAuthenticated, currentPage]);

  const navigateTo = (page: Page, careerId?: string) => {
    setCurrentPage(page);
    if (careerId) {
      setSelectedCareerId(careerId);
    }
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Navigation */}
      <Navigation 
        currentPage={currentPage} 
        navigateTo={navigateTo} 
        isAuthenticated={isAuthenticated}
        onLogout={logout}
      />

      {/* Main Content */}
      <main className="pt-16">
        {currentPage === 'landing' && <LandingPage navigateTo={navigateTo} />}
        {currentPage === 'login' && <LoginPage navigateTo={navigateTo} onLogin={login} />}
        {currentPage === 'register' && <RegisterPage navigateTo={navigateTo} onLogin={login} />}
        {currentPage === 'dashboard' && isAuthenticated && <DashboardPage navigateTo={navigateTo} />}
        {currentPage === 'assessment' && isAuthenticated && <AssessmentPage navigateTo={navigateTo} />}
        {currentPage === 'academic' && isAuthenticated && <AcademicInputPage navigateTo={navigateTo} />}
        {currentPage === 'results' && isAuthenticated && <ResultsPage navigateTo={navigateTo} />}
        {currentPage === 'careers' && <CareersPage navigateTo={navigateTo} />}
        {currentPage === 'career-detail' && selectedCareerId && (
          <CareerDetailPage careerId={selectedCareerId} navigateTo={navigateTo} />
        )}
        {currentPage === 'about' && <AboutPage navigateTo={navigateTo} />}
        {currentPage === 'how-it-works' && <HowItWorksPage navigateTo={navigateTo} />}
        {currentPage === 'contact' && <ContactPage navigateTo={navigateTo} />}
        {currentPage === 'kuccps-guide' && <KUCCPSGuidePage navigateTo={navigateTo} />}
        {currentPage === 'blog' && <BlogPage navigateTo={navigateTo} />}
        {currentPage === 'faq' && <FAQPage navigateTo={navigateTo} />}
        {currentPage === 'support' && <SupportPage navigateTo={navigateTo} />}
      </main>

      {/* Footer */}
      <Footer navigateTo={navigateTo} />
    </div>
  );
}

// Navigation Component
function Navigation({ 
  currentPage, 
  navigateTo, 
  isAuthenticated, 
  onLogout 
}: { 
  currentPage: Page; 
  navigateTo: (page: Page, careerId?: string) => void; 
  isAuthenticated: boolean;
  onLogout: () => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = isAuthenticated 
    ? [
        { label: 'Dashboard', page: 'dashboard' as Page },
        { label: 'Assessment', page: 'assessment' as Page },
        { label: 'Careers', page: 'careers' as Page },
        { label: 'Results', page: 'results' as Page },
      ]
    : [
        { label: 'Home', page: 'landing' as Page },
        { label: 'Careers', page: 'careers' as Page },
      ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => navigateTo(isAuthenticated ? 'dashboard' : 'landing')}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl text-slate-900">CareerGuide</span>
            <Badge variant="secondary" className="ml-2 text-xs">Kenya</Badge>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Button
                key={item.page}
                variant={currentPage === item.page ? 'default' : 'ghost'}
                size="sm"
                onClick={() => navigateTo(item.page)}
                className={cn(
                  "rounded-lg",
                  currentPage === item.page && "bg-blue-600 hover:bg-blue-700"
                )}
              >
                {item.label}
              </Button>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-2">
            {isAuthenticated ? (
              <Button variant="outline" size="sm" onClick={onLogout}>
                Sign Out
              </Button>
            ) : (
              <>
                <Button variant="ghost" size="sm" onClick={() => navigateTo('login')}>
                  Sign In
                </Button>
                <Button size="sm" onClick={() => navigateTo('register')} className="bg-blue-600 hover:bg-blue-700">
                  Get Started
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <div className="flex flex-col gap-2 mt-8">
                {navItems.map((item) => (
                  <Button
                    key={item.page}
                    variant={currentPage === item.page ? 'default' : 'ghost'}
                    onClick={() => {
                      navigateTo(item.page);
                      setIsOpen(false);
                    }}
                    className="justify-start"
                  >
                    {item.label}
                  </Button>
                ))}
                <Separator className="my-4" />
                {isAuthenticated ? (
                  <Button variant="outline" onClick={onLogout} className="justify-start">
                    Sign Out
                  </Button>
                ) : (
                  <>
                    <Button variant="ghost" onClick={() => { navigateTo('login'); setIsOpen(false); }} className="justify-start">
                      Sign In
                    </Button>
                    <Button onClick={() => { navigateTo('register'); setIsOpen(false); }} className="justify-start bg-blue-600">
                      Get Started
                    </Button>
                  </>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}

// Landing Page
function LandingPage({ navigateTo }: { navigateTo: (page: Page) => void }) {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
                <Sparkles className="w-4 h-4" />
                <span>AI-Powered Career Guidance</span>
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 leading-tight">
                Discover Your Perfect
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                  {' '}Career Path
                </span>
              </h1>
              <p className="text-lg text-slate-600 max-w-xl">
                Take scientifically-backed psychometric assessments and get personalized career 
                recommendations based on your personality, interests, and KCSE performance.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg" 
                  onClick={() => navigateTo('register')}
                  className="bg-blue-600 hover:bg-blue-700 text-lg px-8"
                >
                  Start Your Journey
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => navigateTo('careers')}
                  className="text-lg px-8"
                >
                  Explore Careers
                </Button>
              </div>
              <div className="flex items-center gap-8 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Free Assessment</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>92 Questions</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Instant Results</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-3xl blur-3xl opacity-20" />
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 border border-slate-100">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                      <Brain className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">Psychometric Analysis</h3>
                      <p className="text-sm text-slate-500">Big Five + RIASEC assessments</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                      <Target className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">KUCCPS Integration</h3>
                      <p className="text-sm text-slate-500">Real cluster point calculations</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                      <BarChart3 className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">AI Recommendations</h3>
                      <p className="text-sm text-slate-500">Personalized career matches</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              How CareerGuide Works
            </h2>
            <p className="text-slate-600">
              Our comprehensive career guidance system uses scientifically validated assessments 
              and AI to help you make informed decisions about your future.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Brain className="w-8 h-8" />}
              title="1. Take Assessments"
              description="Complete the Big Five (44 questions) and RIASEC (48 questions) personality assessments."
              color="blue"
            />
            <FeatureCard 
              icon={<GraduationCap className="w-8 h-8" />}
              title="2. Enter KCSE Grades"
              description="Input your KCSE subject grades to calculate your KUCCPS cluster points."
              color="green"
            />
            <FeatureCard 
              icon={<Briefcase className="w-8 h-8" />}
              title="3. Get Recommendations"
              description="Receive AI-powered career recommendations with detailed explanations."
              color="purple"
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <StatCard number="50+" label="Career Paths" />
            <StatCard number="200+" label="University Courses" />
            <StatCard number="92" label="Assessment Questions" />
            <StatCard number="100%" label="Free Access" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-12 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Find Your Perfect Career?
            </h2>
            <p className="text-blue-100 mb-8 max-w-xl mx-auto">
              Join thousands of Kenyan students who have discovered their ideal career path 
              through our AI-powered guidance system.
            </p>
            <Button 
              size="lg" 
              variant="secondary"
              onClick={() => navigateTo('register')}
              className="text-lg px-8"
            >
              Get Started for Free
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

// Feature Card Component
function FeatureCard({ 
  icon, 
  title, 
  description, 
  color 
}: { 
  icon: React.ReactNode; 
  title: string; 
  description: string; 
  color: 'blue' | 'green' | 'purple';
}) {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    purple: 'bg-purple-50 text-purple-600',
  };

  return (
    <Card className="border-slate-100 hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className={`w-16 h-16 ${colorClasses[color]} rounded-2xl flex items-center justify-center mb-4`}>
          {icon}
        </div>
        <h3 className="text-xl font-semibold text-slate-900 mb-2">{title}</h3>
        <p className="text-slate-600">{description}</p>
      </CardContent>
    </Card>
  );
}

// Stat Card Component
function StatCard({ number, label }: { number: string; label: string }) {
  return (
    <div>
      <div className="text-4xl font-bold text-blue-400 mb-2">{number}</div>
      <div className="text-slate-400">{label}</div>
    </div>
  );
}

// Sparkles Icon Component
function Sparkles({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  );
}

// Login Page
function LoginPage({ 
  navigateTo, 
  onLogin 
}: { 
  navigateTo: (page: Page, careerId?: string) => void; 
  onLogin: (user: any, token: string) => void;
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    onLogin({
      id: 'user-001',
      email,
      firstName: 'John',
      lastName: 'Doe',
      phone: '+254712345678',
      county: 'Nairobi',
      highSchoolType: 'NATIONAL',
    }, 'mock-token');
    
    navigateTo('dashboard');
    setIsLoading(false);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <User className="w-8 h-8 text-blue-600" />
          </div>
          <CardTitle className="text-2xl">Welcome Back</CardTitle>
          <CardDescription>Sign in to continue your career journey</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="you@example.com"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="••••••••"
                required
              />
            </div>
            <Button 
              type="submit" 
              className="w-full bg-blue-600 hover:bg-blue-700"
              disabled={isLoading}
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>
          <p className="text-center mt-4 text-sm text-slate-600">
            Don't have an account?{' '}
            <button 
              onClick={() => navigateTo('register')}
              className="text-blue-600 hover:underline font-medium"
            >
              Sign up
            </button>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

// Register Page
function RegisterPage({ 
  navigateTo, 
  onLogin 
}: { 
  navigateTo: (page: Page, careerId?: string) => void; 
  onLogin: (user: any, token: string) => void;
}) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    county: '',
    highSchoolType: 'NATIONAL',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    onLogin({
      id: 'user-' + Date.now(),
      ...formData,
    }, 'mock-token');
    
    navigateTo('dashboard');
    setIsLoading(false);
  };

  const counties = [
    'Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Uasin Gishu', 'Kiambu', 'Machakos',
    'Kajiado', 'Nyeri', 'Meru', 'Kakamega', 'Bungoma', 'Busia', 'Kisii', 'Nyamira'
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4">
      <Card className="w-full max-w-lg">
        <CardHeader className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Award className="w-8 h-8 text-green-600" />
          </div>
          <CardTitle className="text-2xl">Create Your Account</CardTitle>
          <CardDescription>Start your personalized career assessment</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="+254..."
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">County</label>
              <select
                value={formData.county}
                onChange={(e) => setFormData({...formData, county: e.target.value})}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Select County</option>
                {counties.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">High School Type</label>
              <select
                value={formData.highSchoolType}
                onChange={(e) => setFormData({...formData, highSchoolType: e.target.value})}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="NATIONAL">National School</option>
                <option value="EXTRA_COUNTY">Extra County School</option>
                <option value="COUNTY">County School</option>
                <option value="SUB_COUNTY">Sub-County School</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <Button 
              type="submit" 
              className="w-full bg-blue-600 hover:bg-blue-700"
              disabled={isLoading}
            >
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </Button>
          </form>
          <p className="text-center mt-4 text-sm text-slate-600">
            Already have an account?{' '}
            <button 
              onClick={() => navigateTo('login')}
              className="text-blue-600 hover:underline font-medium"
            >
              Sign in
            </button>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

// Dashboard Page
function DashboardPage({ navigateTo }: { navigateTo: (page: Page, careerId?: string) => void }) {
  const { user } = useAuthStore();
  const { bigFiveCompleted, riasecCompleted } = useAssessmentStore();
  const { kcseSubjects } = useProfileStore();
  const { recommendations, savedCareers } = useRecommendationsStore();

  const hasKCSE = Object.keys(kcseSubjects).length > 0;
  const hasRecommendations = recommendations.length > 0;

  const completionSteps = [
    { 
      label: 'Complete Big Five Assessment', 
      completed: bigFiveCompleted,
      action: () => navigateTo('assessment')
    },
    { 
      label: 'Complete RIASEC Assessment', 
      completed: riasecCompleted,
      action: () => navigateTo('assessment')
    },
    { 
      label: 'Enter KCSE Grades', 
      completed: hasKCSE,
      action: () => navigateTo('academic')
    },
    { 
      label: 'Get AI Recommendations', 
      completed: hasRecommendations,
      action: () => navigateTo('results')
    },
  ];

  const completedCount = completionSteps.filter(s => s.completed).length;
  const progress = (completedCount / completionSteps.length) * 100;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">
          Welcome back, {user?.firstName}!
        </h1>
        <p className="text-slate-600 mt-1">
          Continue your career discovery journey
        </p>
      </div>

      {/* Progress Overview */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Your Progress</h2>
              <p className="text-sm text-slate-500">{completedCount} of {completionSteps.length} steps completed</p>
            </div>
            <div className="text-2xl font-bold text-blue-600">{Math.round(progress)}%</div>
          </div>
          <Progress value={progress} className="h-2" />
        </CardContent>
      </Card>

      {/* Quick Actions Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <QuickActionCard
          icon={<Brain className="w-6 h-6" />}
          title="Assessments"
          description={bigFiveCompleted && riasecCompleted ? "Completed" : "Take psychometric tests"}
          onClick={() => navigateTo('assessment')}
          color="blue"
          completed={bigFiveCompleted && riasecCompleted}
        />
        <QuickActionCard
          icon={<GraduationCap className="w-6 h-6" />}
          title="KCSE Grades"
          description={hasKCSE ? "Grades entered" : "Enter your grades"}
          onClick={() => navigateTo('academic')}
          color="green"
          completed={hasKCSE}
        />
        <QuickActionCard
          icon={<Briefcase className="w-6 h-6" />}
          title="Careers"
          description="Explore 50+ career paths"
          onClick={() => navigateTo('careers')}
          color="purple"
        />
        <QuickActionCard
          icon={<BarChart3 className="w-6 h-6" />}
          title="Results"
          description={hasRecommendations ? "View recommendations" : "Get AI recommendations"}
          onClick={() => navigateTo('results')}
          color="orange"
          completed={hasRecommendations}
        />
      </div>

      {/* Main Dashboard Content */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column - Steps & Activity */}
        <div className="lg:col-span-2 space-y-8">
          {/* Completion Steps */}
          <Card>
            <CardHeader>
              <CardTitle>Complete Your Profile</CardTitle>
              <CardDescription>Follow these steps to get personalized recommendations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {completionSteps.map((step, index) => (
                  <div 
                    key={index}
                    className={`flex items-center justify-between p-4 rounded-lg border ${
                      step.completed ? 'bg-green-50 border-green-200' : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        step.completed ? 'bg-green-500 text-white' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {step.completed ? <CheckCircle className="w-5 h-5" /> : index + 1}
                      </div>
                      <span className={step.completed ? 'text-green-800' : 'text-slate-700'}>
                        {step.label}
                      </span>
                    </div>
                    {!step.completed && (
                      <Button size="sm" onClick={step.action}>
                        Start
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Recommendations */}
          {hasRecommendations && (
            <Card>
              <CardHeader>
                <CardTitle>Your Top Recommendations</CardTitle>
                <CardDescription>Based on your assessments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recommendations.slice(0, 3).map((rec) => (
                    <div 
                      key={rec.id}
                      className="flex items-center justify-between p-4 border border-slate-100 rounded-lg hover:bg-slate-50 cursor-pointer"
                      onClick={() => navigateTo('career-detail', rec.career.id)}
                    >
                      <div>
                        <h4 className="font-semibold text-slate-900">{rec.career.title}</h4>
                        <p className="text-sm text-slate-500">{rec.career.sector}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge className={rec.matchScore >= 80 ? 'bg-green-500' : rec.matchScore >= 60 ? 'bg-yellow-500' : 'bg-slate-500'}>
                          {rec.matchScore}% Match
                        </Badge>
                        <ChevronRight className="w-5 h-5 text-slate-400" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right Column - Stats & Saved */}
        <div className="space-y-8">
          {/* Profile Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Profile Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <User className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Name</p>
                    <p className="font-medium">{user?.firstName} {user?.lastName}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <MapPinIcon className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">County</p>
                    <p className="font-medium">{user?.county}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <School className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">School Type</p>
                    <p className="font-medium">{user?.highSchoolType?.replace('_', ' ')}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Saved Careers */}
          <Card>
            <CardHeader>
              <CardTitle>Saved Careers</CardTitle>
            </CardHeader>
            <CardContent>
              {savedCareers.length > 0 ? (
                <div className="space-y-2">
                  {savedCareers.map((careerId) => {
                    const career = careers.find(c => c.id === careerId);
                    return career ? (
                      <div 
                        key={careerId}
                        className="p-3 border border-slate-100 rounded-lg hover:bg-slate-50 cursor-pointer"
                        onClick={() => navigateTo('career-detail', careerId)}
                      >
                        <p className="font-medium text-slate-900">{career.title}</p>
                        <p className="text-sm text-slate-500">{career.sector}</p>
                      </div>
                    ) : null;
                  })}
                </div>
              ) : (
                <p className="text-slate-500 text-center py-4">No saved careers yet</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

// Quick Action Card
function QuickActionCard({ 
  icon, 
  title, 
  description, 
  onClick, 
  color,
  completed 
}: { 
  icon: React.ReactNode; 
  title: string; 
  description: string; 
  onClick: () => void;
  color: 'blue' | 'green' | 'purple' | 'orange';
  completed?: boolean;
}) {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600 hover:bg-blue-100',
    green: 'bg-green-50 text-green-600 hover:bg-green-100',
    purple: 'bg-purple-50 text-purple-600 hover:bg-purple-100',
    orange: 'bg-orange-50 text-orange-600 hover:bg-orange-100',
  };

  return (
    <Card 
      className={`cursor-pointer transition-all hover:shadow-md ${colorClasses[color]}`}
      onClick={onClick}
    >
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
            {icon}
          </div>
          {completed && <CheckCircle className="w-5 h-5 text-green-500" />}
        </div>
        <h3 className="font-semibold text-slate-900 mt-4">{title}</h3>
        <p className="text-sm text-slate-600 mt-1">{description}</p>
      </CardContent>
    </Card>
  );
}

// MapPin Icon
function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

// School Icon
function School({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
    </svg>
  );
}

// Assessment Page
function AssessmentPage({ navigateTo: _navigateTo }: { navigateTo: (page: Page, careerId?: string) => void }) {
  const [activeTab, setActiveTab] = useState('bigfive');
  const { bigFiveAnswers, riasecAnswers, setBigFiveAnswer, setRIASECAnswer, bigFiveCompleted, riasecCompleted, setBigFiveCompleted, setRIASECCompleted } = useAssessmentStore();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Psychometric Assessments</h1>
        <p className="text-slate-600 mt-2">
          Complete both assessments to get accurate career recommendations
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="bigfive" className="relative">
            Big Five Inventory
            {bigFiveCompleted && <CheckCircle className="w-4 h-4 ml-2 text-green-500 inline" />}
          </TabsTrigger>
          <TabsTrigger value="riasec" className="relative">
            RIASEC Assessment
            {riasecCompleted && <CheckCircle className="w-4 h-4 ml-2 text-green-500 inline" />}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="bigfive" className="mt-6">
          <AssessmentPanel
            title="Big Five Personality Assessment"
            description="The Big Five Inventory measures your personality across five dimensions: Openness, Conscientiousness, Extraversion, Agreeableness, and Neuroticism."
            questions={bigFiveQuestions}
            answers={bigFiveAnswers}
            onAnswer={setBigFiveAnswer}
            onComplete={setBigFiveCompleted}
            completed={bigFiveCompleted}
            likertScale={[
              { value: 1, label: "Disagree Strongly" },
              { value: 2, label: "Disagree a Little" },
              { value: 3, label: "Neutral" },
              { value: 4, label: "Agree a Little" },
              { value: 5, label: "Agree Strongly" },
            ]}
          />
        </TabsContent>

        <TabsContent value="riasec" className="mt-6">
          <AssessmentPanel
            title="RIASEC Interest Assessment"
            description="Holland's RIASEC model identifies your career interests across six types: Realistic, Investigative, Artistic, Social, Enterprising, and Conventional."
            questions={riasecQuestions}
            answers={riasecAnswers}
            onAnswer={setRIASECAnswer}
            onComplete={setRIASECCompleted}
            completed={riasecCompleted}
            likertScale={[
              { value: 1, label: "Dislike Very Much" },
              { value: 2, label: "Dislike Somewhat" },
              { value: 3, label: "Neutral" },
              { value: 4, label: "Like Somewhat" },
              { value: 5, label: "Like Very Much" },
            ]}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Assessment Panel Component
function AssessmentPanel({
  title,
  description,
  questions,
  answers,
  onAnswer,
  onComplete,
  completed,
  likertScale,
}: {
  title: string;
  description: string;
  questions: Array<{ id: number; text: string; category: string }>;
  answers: Record<number, number>;
  onAnswer: (id: number, value: number) => void;
  onComplete: () => void;
  completed: boolean;
  likertScale: Array<{ value: number; label: string }>;
}) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const progress = ((Object.keys(answers).length) / questions.length) * 100;

  if (completed) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mb-2">Assessment Completed!</h3>
          <p className="text-slate-600 mb-6">
            You've completed all {questions.length} questions. Great job!
          </p>
          <Button onClick={onComplete} variant="outline">
            Retake Assessment
          </Button>
        </CardContent>
      </Card>
    );
  }

  const question = questions[currentQuestion];
  const answeredCount = Object.keys(answers).length;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-6">
          <div className="flex justify-between text-sm text-slate-500 mb-2">
            <span>Question {currentQuestion + 1} of {questions.length}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <div className="bg-slate-50 rounded-xl p-6 mb-6">
          <p className="text-lg text-slate-900 mb-6">{question.text}</p>
          <div className="grid gap-3">
            {likertScale.map((option) => (
              <button
                key={option.value}
                onClick={() => {
                  onAnswer(question.id, option.value);
                  if (currentQuestion < questions.length - 1) {
                    setCurrentQuestion(currentQuestion + 1);
                  }
                }}
                className={`p-4 rounded-lg border-2 text-left transition-all ${
                  answers[question.id] === option.value
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-slate-200 hover:border-blue-300 bg-white'
                }`}
              >
                <span className="font-medium text-slate-900">{option.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
            disabled={currentQuestion === 0}
          >
            Previous
          </Button>
          {answeredCount === questions.length && (
            <Button onClick={onComplete} className="bg-green-600 hover:bg-green-700">
              Complete Assessment
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

// Academic Input Page
function AcademicInputPage({ navigateTo: _navigateTo }: { navigateTo: (page: Page, careerId?: string) => void }) {
  const { kcseSubjects, kcseYear, updateKCSESubject, setKCSEYear, setClusterPoints } = useProfileStore();
  const [showResults, setShowResults] = useState(false);

  const handleCalculate = () => {
    const points = calculateAllClusterPoints(kcseSubjects as Record<string, any>);
    setClusterPoints(points);
    setShowResults(true);
  };

  // Subject categories for display
  const subjectCategories = {
    compulsory: kcseSubjectList.filter((s: any) => s.category === 'compulsory'),
    science: kcseSubjectList.filter((s: any) => s.category === 'science'),
    humanity: kcseSubjectList.filter((s: any) => s.category === 'humanity'),
    technical: kcseSubjectList.filter((s: any) => s.category === 'technical'),
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">KCSE Grade Entry</h1>
        <p className="text-slate-600 mt-2">
          Enter your KCSE grades to calculate your KUCCPS cluster points
        </p>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Your KCSE Results</CardTitle>
          <CardDescription>Select your grades for each subject</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-700 mb-2">KCSE Year</label>
            <select
              value={kcseYear}
              onChange={(e) => setKCSEYear(parseInt(e.target.value))}
              className="w-full max-w-xs px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              {[2024, 2023, 2022, 2021, 2020].map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Compulsory Subjects */}
            <div>
              <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-600" />
                Compulsory Subjects
              </h3>
              <div className="space-y-3">
                {subjectCategories.compulsory.map((subject: any) => (
                  <SubjectGradeSelector
                    key={subject.code}
                    subject={subject}
                    value={(kcseSubjects as Record<string, string>)[subject.name] || ''}
                    onChange={(grade) => updateKCSESubject(subject.name as any, grade)}
                  />
                ))}
              </div>
            </div>

            {/* Sciences */}
            <div>
              <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                Sciences (Select at least 2)
              </h3>
              <div className="space-y-3">
                {subjectCategories.science.map((subject: any) => (
                  <SubjectGradeSelector
                    key={subject.code}
                    subject={subject}
                    value={(kcseSubjects as Record<string, string>)[subject.name] || ''}
                    onChange={(grade) => updateKCSESubject(subject.name as any, grade)}
                  />
                ))}
              </div>
            </div>

            {/* Humanities */}
            <div>
              <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-purple-600" />
                Humanities
              </h3>
              <div className="space-y-3">
                {subjectCategories.humanity.map((subject: any) => (
                  <SubjectGradeSelector
                    key={subject.code}
                    subject={subject}
                    value={(kcseSubjects as Record<string, string>)[subject.name] || ''}
                    onChange={(grade) => updateKCSESubject(subject.name as any, grade)}
                  />
                ))}
              </div>
            </div>

            {/* Technical */}
            <div>
              <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-orange-600" />
                Technical Subjects
              </h3>
              <div className="space-y-3">
                {subjectCategories.technical.map((subject: any) => (
                  <SubjectGradeSelector
                    key={subject.code}
                    subject={subject}
                    value={(kcseSubjects as Record<string, string>)[subject.name] || ''}
                    onChange={(grade) => updateKCSESubject(subject.name as any, grade)}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8">
            <Button 
              onClick={handleCalculate}
              className="w-full bg-blue-600 hover:bg-blue-700"
              disabled={Object.keys(kcseSubjects).length < 7}
            >
              <BarChart3 className="w-5 h-5 mr-2" />
              Calculate Cluster Points
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      {showResults && <ClusterPointResults />}
    </div>
  );
}

// Subject Grade Selector
function SubjectGradeSelector({ 
  subject, 
  value, 
  onChange 
}: { 
  subject: { name: string; code: string }; 
  value: string; 
  onChange: (grade: string) => void;
}) {
  return (
    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
      <span className="font-medium text-slate-700">{subject.name}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="px-3 py-1 border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 text-sm"
      >
        <option value="">Select Grade</option>
        {gradeOptions.map(grade => (
          <option key={grade} value={grade}>{grade}</option>
        ))}
      </select>
    </div>
  );
}

// Cluster Point Results
function ClusterPointResults() {
  const { clusterPoints, kcseSubjects } = useProfileStore();
  
  if (!clusterPoints) return null;

  const eligibleClusters = getEligibleClusters(kcseSubjects as Record<string, any>, 25);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Cluster Points</CardTitle>
        <CardDescription>
          Based on your grades, here are your calculated cluster points
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-6">
          <h3 className="font-semibold text-slate-900 mb-3">
            Eligible Clusters ({eligibleClusters.length})
          </h3>
          {eligibleClusters.length > 0 ? (
            <div className="space-y-2">
              {eligibleClusters.slice(0, 5).map(({ cluster, points }) => (
                <div 
                  key={cluster.number}
                  className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg"
                >
                  <div>
                    <span className="font-medium text-green-900">Cluster {cluster.number}</span>
                    <span className="text-sm text-green-700 ml-2">- {cluster.name}</span>
                  </div>
                  <Badge className="bg-green-500">{points.toFixed(2)} points</Badge>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-slate-500">Enter more subjects to see eligible clusters</p>
          )}
        </div>

        <div>
          <h3 className="font-semibold text-slate-900 mb-3">All Cluster Points</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {Object.entries(clusterPoints).map(([cluster, points]) => (
              <div 
                key={cluster}
                className={`p-3 rounded-lg text-center ${
                  points >= 25 ? 'bg-blue-50 border border-blue-200' : 'bg-slate-50 border border-slate-200'
                }`}
              >
                <div className="text-xs text-slate-500">{cluster.replace('_', ' ')}</div>
                <div className={`font-bold ${points >= 25 ? 'text-blue-600' : 'text-slate-400'}`}>
                  {points.toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Results Page
function ResultsPage({ navigateTo }: { navigateTo: (page: Page) => void }) {
  const { bigFiveAnswers, riasecAnswers } = useAssessmentStore();
  const { kcseSubjects } = useProfileStore();
  const { recommendations, isGenerating, setRecommendations, setIsGenerating } = useRecommendationsStore();
  const [selectedRec, setSelectedRec] = useState<string | null>(null);

  const hasAllData = Object.keys(bigFiveAnswers).length === 44 && 
                     Object.keys(riasecAnswers).length === 48 &&
                     Object.keys(kcseSubjects).length >= 7;

  const handleGenerate = async () => {
    setIsGenerating(true);
    
    const bigFiveScores = calculateBigFiveScores(bigFiveAnswers);
    const riasecScores = calculateRIASECScores(riasecAnswers);

    const recs = await generateCareerRecommendations({
      studentData: {
        bigFive: bigFiveScores,
        riasec: riasecScores,
        kcseSubjects: kcseSubjects as Record<string, string>,
      },
      topN: 5,
    });

    setRecommendations(recs);
    setIsGenerating(false);
  };

  if (selectedRec) {
    const recommendation = recommendations.find(r => r.id === selectedRec);
    if (recommendation) {
      return (
        <RecommendationDetail 
          recommendation={recommendation}
          onBack={() => setSelectedRec(null)}
          bigFive={calculateBigFiveScores(bigFiveAnswers)}
          riasec={calculateRIASECScores(riasecAnswers)}
        />
      );
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Your Career Recommendations</h1>
        <p className="text-slate-600 mt-2">
          AI-powered recommendations based on your assessments
        </p>
      </div>

      {!hasAllData ? (
        <Card>
          <CardContent className="p-8 text-center">
            <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-10 h-10 text-yellow-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Complete Your Profile</h3>
            <p className="text-slate-600 mb-6">
              Please complete both assessments and enter your KCSE grades to get recommendations.
            </p>
            <div className="flex gap-4 justify-center">
              <Button onClick={() => navigateTo('assessment')} variant="outline">
                Take Assessments
              </Button>
              <Button onClick={() => navigateTo('academic')} variant="outline">
                Enter Grades
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : recommendations.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Brain className="w-10 h-10 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Generate Recommendations</h3>
            <p className="text-slate-600 mb-6">
              Our AI will analyze your personality, interests, and academic performance to suggest the best career paths.
            </p>
            <Button 
              onClick={handleGenerate}
              disabled={isGenerating}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 mr-2" />
                  Generate Recommendations
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {/* Profile Summary Card */}
          <Card>
            <CardHeader>
              <CardTitle>Your Profile Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-700">
                {generateProfileSummary(
                  calculateBigFiveScores(bigFiveAnswers),
                  calculateRIASECScores(riasecAnswers)
                )}
              </p>
              <div className="mt-4 flex items-center gap-4">
                <Badge variant="outline" className="text-sm">
                  Holland Code: {getHollandCode(calculateRIASECScores(riasecAnswers))}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Recommendations Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendations.map((rec) => (
              <RecommendationCard 
                key={rec.id}
                recommendation={rec}
                onClick={() => setSelectedRec(rec.id)}
              />
            ))}
          </div>

          {/* Regenerate Button */}
          <div className="text-center">
            <Button 
              onClick={handleGenerate}
              disabled={isGenerating}
              variant="outline"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Regenerating...
                </>
              ) : (
                <>
                  <RefreshCw className="w-5 h-5 mr-2" />
                  Regenerate Recommendations
                </>
              )}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

// Alert Triangle Icon
function AlertTriangle({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  );
}

// Loader2 Icon
function Loader2({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
    </svg>
  );
}

// RefreshCw Icon
function RefreshCw({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
    </svg>
  );
}

// Recommendation Detail Page
function RecommendationDetail({ 
  recommendation, 
  onBack,
  bigFive,
  riasec,
}: { 
  recommendation: any;
  onBack: () => void;
  bigFive: any;
  riasec: any;
}) {
  const { kcseSubjects } = useProfileStore();
  const [activeTab, setActiveTab] = useState('overview');
  const { saveCareer, unsaveCareer, savedCareers } = useRecommendationsStore();

  const isSaved = savedCareers.includes(recommendation.career.id);

  const decisionTree = generateDecisionTree(recommendation.career, bigFive, riasec, kcseSubjects as Record<string, string>);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Button variant="ghost" onClick={onBack} className="mb-6">
        <ChevronLeft className="w-5 h-5 mr-2" />
        Back to Results
      </Button>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">{recommendation.career.title}</h1>
            <p className="text-slate-600 mt-2">{recommendation.career.sector}</p>
          </div>
          <div className="flex items-center gap-4">
            <Badge className={recommendation.matchScore >= 80 ? 'bg-green-500 text-lg px-4 py-2' : recommendation.matchScore >= 60 ? 'bg-yellow-500 text-lg px-4 py-2' : 'bg-slate-500 text-lg px-4 py-2'}>
              {recommendation.matchScore}% Match
            </Badge>
            <Button
              variant={isSaved ? 'default' : 'outline'}
              onClick={() => isSaved ? unsaveCareer(recommendation.career.id) : saveCareer(recommendation.career.id)}
            >
              <Heart className={`w-5 h-5 mr-2 ${isSaved ? 'fill-current' : ''}`} />
              {isSaved ? 'Saved' : 'Save'}
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="analysis">AI Analysis</TabsTrigger>
          <TabsTrigger value="pathway">Career Pathway</TabsTrigger>
          <TabsTrigger value="courses">Courses</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>About This Career</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-700">{recommendation.career.description}</p>
              
              <div className="grid md:grid-cols-3 gap-6 mt-6">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-600 font-medium">Market Demand</p>
                  <p className="text-lg font-bold text-blue-900">{recommendation.marketOutlook.demandLevel}</p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-600 font-medium">Entry Salary</p>
                  <p className="text-lg font-bold text-green-900">KES {recommendation.marketOutlook.avgEntrySalaryKes.toLocaleString()}</p>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg">
                  <p className="text-sm text-purple-600 font-medium">Growth</p>
                  <p className="text-lg font-bold text-purple-900">{recommendation.marketOutlook.growthProjection}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Required Skills</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {recommendation.career.skillsRequired.map((skill: string) => (
                  <Badge key={skill} variant="secondary">{skill}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {recommendation.risks.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Considerations</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {recommendation.risks.map((risk: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2 text-slate-700">
                      <AlertCircle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                      {risk}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="analysis" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Why This Career Matches You</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-700">{recommendation.reasoning}</p>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>RIASEC Alignment</CardTitle>
              </CardHeader>
              <CardContent>
                <RIASECChart 
                  studentScores={riasec}
                  careerScores={recommendation.career.riasecProfile}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Personality Traits</CardTitle>
              </CardHeader>
              <CardContent>
                <BigFiveChart 
                  studentScores={bigFive}
                  requiredScores={recommendation.career.requiredTraits}
                />
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Decision Process</CardTitle>
            </CardHeader>
            <CardContent>
              <DecisionTreeVisualizer data={decisionTree} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pathway" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recommended Education Path</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="font-bold text-blue-600">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">Recommended Course</h4>
                    <p className="text-slate-700">{recommendation.pathway.recommendedCourse}</p>
                  </div>
                </div>

                {recommendation.pathway.alternativeCourses.length > 0 && (
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="font-bold text-green-600">2</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">Alternative Courses</h4>
                      <ul className="mt-2 space-y-1">
                        {recommendation.pathway.alternativeCourses.map((course: string, idx: number) => (
                          <li key={idx} className="text-slate-700">• {course}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="font-bold text-purple-600">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">Key Skills to Develop</h4>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {recommendation.pathway.keySkillsToDevelop.map((skill: string) => (
                        <Badge key={skill} variant="outline">{skill}</Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="font-bold text-orange-600">4</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">Time to Proficiency</h4>
                    <p className="text-slate-700">Approximately {recommendation.pathway.estimatedYearsToProficiency} years</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Development Areas</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {generateDevelopmentAreas(recommendation.career, bigFive, riasec).map((area: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-2 text-slate-700">
                    <Target className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                    {area}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="courses" className="mt-6">
          <CourseMatcher careerId={recommendation.career.id} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

// ChevronLeft Icon
function ChevronLeft({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
  );
}

// Heart Icon
function Heart({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  );
}

// AlertCircle Icon
function AlertCircle({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

// Careers Page
function CareersPage({ navigateTo }: { navigateTo: (page: Page, careerId?: string) => void }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSector, setSelectedSector] = useState('All');
  const [filteredCareers, setFilteredCareers] = useState(careers);

  const sectors = ['All', ...getAllSectors()];

  useEffect(() => {
    let result = careers;
    
    if (searchQuery) {
      result = searchCareers(searchQuery);
    }
    
    if (selectedSector !== 'All') {
      result = result.filter(c => c.sector === selectedSector);
    }
    
    setFilteredCareers(result);
  }, [searchQuery, selectedSector]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Explore Careers</h1>
        <p className="text-slate-600 mt-2">
          Browse through 50+ career paths available in Kenya
        </p>
      </div>

      {/* Search and Filter */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Search Careers</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by title, skill, or description..."
                  className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Filter by Sector</label>
              <select
                value={selectedSector}
                onChange={(e) => setSelectedSector(e.target.value)}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                {sectors.map(sector => (
                  <option key={sector} value={sector}>{sector}</option>
                ))}
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCareers.map((career) => (
          <CareerCard 
            key={career.id}
            career={career}
            onClick={() => navigateTo('career-detail', career.id)}
          />
        ))}
      </div>

      {filteredCareers.length === 0 && (
        <div className="text-center py-12">
          <p className="text-slate-500">No careers found matching your criteria</p>
        </div>
      )}
    </div>
  );
}

// Search Icon
function Search({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  );
}

// Career Detail Page
function CareerDetailPage({ 
  careerId, 
  navigateTo 
}: { 
  careerId: string; 
  navigateTo: (page: Page, careerId?: string) => void;
}) {
  const career = careers.find(c => c.id === careerId);
  
  if (!career) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8 text-center">
        <p className="text-slate-500">Career not found</p>
        <Button onClick={() => navigateTo('careers')} className="mt-4">
          Back to Careers
        </Button>
      </div>
    );
  }

  const careerCourses = getCoursesForCareer(career.id);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Button variant="ghost" onClick={() => navigateTo('careers')} className="mb-6">
        <ChevronLeft className="w-5 h-5 mr-2" />
        Back to Careers
      </Button>

      <div className="mb-8">
        <Badge className="mb-4">{career.sector}</Badge>
        <h1 className="text-4xl font-bold text-slate-900">{career.title}</h1>
        <p className="text-lg text-slate-600 mt-4">{career.description}</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="p-6 text-center">
            <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <p className="text-sm text-slate-500">Market Demand</p>
            <p className="text-xl font-bold text-slate-900">{career.marketDemand}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <Banknote className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="text-sm text-slate-500">Salary Range</p>
            <p className="text-xl font-bold text-slate-900">
              KES {career.avgSalaryMin.toLocaleString()} - {career.avgSalaryMax.toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <GraduationCap className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <p className="text-sm text-slate-500">Education</p>
            <p className="text-xl font-bold text-slate-900">{career.durationYears || 4} Years</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Required Skills</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {career.skillsRequired.map((skill) => (
                <Badge key={skill} variant="secondary">{skill}</Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>RIASEC Profile</CardTitle>
          </CardHeader>
          <CardContent>
            <RIASECChart careerScores={career.riasecProfile} />
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Related Courses</CardTitle>
          </CardHeader>
          <CardContent>
            {careerCourses.length > 0 ? (
              <div className="space-y-4">
                {careerCourses.map((course) => (
                  <div 
                    key={course.id}
                    className="flex items-center justify-between p-4 border border-slate-100 rounded-lg"
                  >
                    <div>
                      <h4 className="font-semibold text-slate-900">{course.title}</h4>
                      <p className="text-sm text-slate-500">{course.universityName}</p>
                      <div className="flex gap-2 mt-1">
                        <Badge variant="outline">Cluster {course.clusterNumber}</Badge>
                        <Badge variant="outline">{course.durationYears} Years</Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-slate-500">Min. Points</p>
                      <p className="font-bold text-slate-900">{course.minClusterPoints}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-slate-500">No specific courses available for this career</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Banknote Icon
function Banknote({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  );
}

// Footer
function Footer({ navigateTo }: { navigateTo: (page: Page) => void }) {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div 
              className="flex items-center gap-2 mb-4 cursor-pointer"
              onClick={() => navigateTo('landing')}
            >
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-white">CareerGuide Kenya</span>
            </div>
            <p className="text-sm">
              AI-powered career guidance for Kenyan secondary school graduates.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => navigateTo('about')} className="hover:text-white text-left">About Us</button></li>
              <li><button onClick={() => navigateTo('how-it-works')} className="hover:text-white text-left">How It Works</button></li>
              <li><button onClick={() => navigateTo('careers')} className="hover:text-white text-left">Careers</button></li>
              <li><button onClick={() => navigateTo('contact')} className="hover:text-white text-left">Contact</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => navigateTo('kuccps-guide')} className="hover:text-white text-left">KUCCPS Guide</button></li>
              <li><button onClick={() => navigateTo('blog')} className="hover:text-white text-left">Career Blog</button></li>
              <li><button onClick={() => navigateTo('faq')} className="hover:text-white text-left">FAQ</button></li>
              <li><button onClick={() => navigateTo('support')} className="hover:text-white text-left">Support</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Connect</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => alert('Facebook page coming soon!')} className="hover:text-white text-left">Facebook</button></li>
              <li><button onClick={() => alert('Twitter page coming soon!')} className="hover:text-white text-left">Twitter</button></li>
              <li><button onClick={() => alert('LinkedIn page coming soon!')} className="hover:text-white text-left">LinkedIn</button></li>
              <li><button onClick={() => alert('Instagram page coming soon!')} className="hover:text-white text-left">Instagram</button></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; 2024 CareerGuide Kenya. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default App;
