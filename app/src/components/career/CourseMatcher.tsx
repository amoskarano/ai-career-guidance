import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { GraduationCap, Clock, Users, Search } from 'lucide-react';
import { getCoursesForCareer } from '@/data/careersData';
import { useProfileStore } from '@/store';
import { getEligibleClusters } from '@/data/kuccpsData';

interface CourseMatcherProps {
  careerId: string;
}

export function CourseMatcher({ careerId }: CourseMatcherProps) {
  const [courses, setCourses] = useState<any[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUniversity, setSelectedUniversity] = useState('All');
  const [showEligibleOnly, setShowEligibleOnly] = useState(false);
  
  const { kcseSubjects, clusterPoints } = useProfileStore();

  useEffect(() => {
    const careerCourses = getCoursesForCareer(careerId);
    setCourses(careerCourses);
    setFilteredCourses(careerCourses);
  }, [careerId]);

  useEffect(() => {
    let result = courses;

    if (searchQuery) {
      result = result.filter(c => 
        c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.universityName.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedUniversity !== 'All') {
      result = result.filter(c => c.universityName === selectedUniversity);
    }

    if (showEligibleOnly && clusterPoints) {
      const eligibleClusters = getEligibleClusters(kcseSubjects as Record<string, any>, 25)
        .map(ec => ec.cluster.number);
      
      result = result.filter(c => {
        const studentPoints = clusterPoints[`CLUSTER_${c.clusterNumber}`] || 0;
        return eligibleClusters.includes(c.clusterNumber) && studentPoints >= c.minClusterPoints;
      });
    }

    setFilteredCourses(result);
  }, [searchQuery, selectedUniversity, showEligibleOnly, courses, clusterPoints, kcseSubjects]);

  const uniqueUniversities = ['All', ...Array.from(new Set(courses.map(c => c.universityName)))];

  const isEligible = (course: any) => {
    if (!clusterPoints) return null;
    const studentPoints = clusterPoints[`CLUSTER_${course.clusterNumber}`] || 0;
    return studentPoints >= course.minClusterPoints;
  };

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Search courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <div>
              <select
                value={selectedUniversity}
                onChange={(e) => setSelectedUniversity(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-md text-sm focus:ring-2 focus:ring-blue-500"
              >
                {uniqueUniversities.map(uni => (
                  <option key={uni} value={uni}>{uni}</option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="eligible-only"
                checked={showEligibleOnly}
                onChange={(e) => setShowEligibleOnly(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
              />
              <label htmlFor="eligible-only" className="text-sm text-slate-700">
                Show eligible courses only
              </label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Course List */}
      {filteredCourses.length > 0 ? (
        <div className="space-y-4">
          {filteredCourses.map((course) => {
            const eligibility = isEligible(course);
            
            return (
              <Card key={course.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                          <GraduationCap className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-slate-900">{course.title}</h3>
                          <p className="text-slate-600">{course.universityName}</p>
                          
                          <div className="flex flex-wrap gap-2 mt-2">
                            <Badge variant="outline">Cluster {course.clusterNumber}</Badge>
                            <Badge variant="outline" className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {course.durationYears} Years
                            </Badge>
                            <Badge variant="outline" className="flex items-center gap-1">
                              <Users className="w-3 h-3" />
                              {course.capacity} seats
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      {eligibility !== null && (
                        <Badge className={eligibility ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}>
                          {eligibility ? 'Eligible' : 'Below Cutoff'}
                        </Badge>
                      )}
                      
                      <div className="text-right">
                        <p className="text-sm text-slate-500">Min. Points</p>
                        <p className="text-lg font-bold text-slate-900">{course.minClusterPoints}</p>
                      </div>
                      
                      <div className="text-right">
                        <p className="text-sm text-slate-500">Tuition/Year</p>
                        <p className="text-lg font-bold text-slate-900">
                          KES {course.tuitionFees.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>

                  {clusterPoints && (
                    <div className="mt-4 pt-4 border-t border-slate-100">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-500">Your Cluster Points:</span>
                        <span className={`font-bold ${
                          (clusterPoints[`CLUSTER_${course.clusterNumber}`] || 0) >= course.minClusterPoints 
                            ? 'text-green-600' : 'text-yellow-600'
                        }`}>
                          {(clusterPoints[`CLUSTER_${course.clusterNumber}`] || 0).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card>
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">No courses found</h3>
            <p className="text-slate-500">
              Try adjusting your search criteria or filters
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
