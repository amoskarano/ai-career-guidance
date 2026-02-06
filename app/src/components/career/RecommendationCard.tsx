import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Briefcase, ChevronRight, CheckCircle, AlertCircle } from 'lucide-react';
import type { CareerRecommendation } from '@/types';

interface RecommendationCardProps {
  recommendation: CareerRecommendation;
  onClick: () => void;
}

export function RecommendationCard({ recommendation, onClick }: RecommendationCardProps) {
  const { career, matchScore, confidence, clusterEligible, marketOutlook } = recommendation;

  const getMatchColor = (score: number) => {
    if (score >= 80) return 'bg-green-500';
    if (score >= 60) return 'bg-yellow-500';
    return 'bg-slate-500';
  };

  const getConfidenceLabel = (conf: string) => {
    switch (conf) {
      case 'high':
        return 'High Confidence';
      case 'medium':
        return 'Medium Confidence';
      case 'low':
        return 'Low Confidence';
      default:
        return conf;
    }
  };

  return (
    <Card 
      className="cursor-pointer hover:shadow-lg transition-all duration-300 border-slate-200 group relative overflow-hidden"
      onClick={onClick}
    >
      {/* Match Score Badge */}
      <div className="absolute top-4 right-4">
        <div className={`w-14 h-14 rounded-full ${getMatchColor(matchScore)} flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
          {matchScore}%
        </div>
      </div>

      <CardHeader className="pb-3 pr-20">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0">
            <Briefcase className="w-6 h-6 text-white" />
          </div>
          <div>
            <Badge variant="outline" className="mb-1 text-xs">
              {career.sector}
            </Badge>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
              {career.title}
            </h3>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <p className="text-sm text-slate-600 line-clamp-2 mb-4">
          {recommendation.reasoning}
        </p>

        {/* Eligibility Badge */}
        <div className="mb-4">
          {clusterEligible ? (
            <Badge className="bg-green-100 text-green-700 border-green-200 flex items-center gap-1 w-fit">
              <CheckCircle className="w-3 h-3" />
              KUCCPS Eligible
            </Badge>
          ) : (
            <Badge className="bg-yellow-100 text-yellow-700 border-yellow-200 flex items-center gap-1 w-fit">
              <AlertCircle className="w-3 h-3" />
              Check Requirements
            </Badge>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="p-2 bg-slate-50 rounded-lg">
            <p className="text-xs text-slate-500">Market Demand</p>
            <p className={`text-sm font-semibold ${
              marketOutlook.demandLevel === 'HIGH' ? 'text-green-600' : 
              marketOutlook.demandLevel === 'MEDIUM' ? 'text-yellow-600' : 'text-slate-600'
            }`}>
              {marketOutlook.demandLevel}
            </p>
          </div>
          <div className="p-2 bg-slate-50 rounded-lg">
            <p className="text-xs text-slate-500">Entry Salary</p>
            <p className="text-sm font-semibold text-slate-700">
              KES {marketOutlook.avgEntrySalaryKes.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <Badge variant="secondary" className="text-xs">
            {getConfidenceLabel(confidence)}
          </Badge>
          <Button variant="ghost" size="sm" className="group-hover:bg-blue-50">
            View Details
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
