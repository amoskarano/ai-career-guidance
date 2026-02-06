import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Briefcase, TrendingUp, GraduationCap } from 'lucide-react';
import type { Career } from '@/types';

interface CareerCardProps {
  career: Career;
  onClick: () => void;
}

export function CareerCard({ career, onClick }: CareerCardProps) {
  const getDemandColor = (demand: string) => {
    switch (demand) {
      case 'HIGH':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'MEDIUM':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'LOW':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <Card 
      className="cursor-pointer hover:shadow-lg transition-all duration-300 border-slate-200 group"
      onClick={onClick}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <Badge variant="outline" className="mb-2 text-xs">
              {career.sector}
            </Badge>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
              {career.title}
            </h3>
          </div>
          <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center group-hover:bg-blue-100 transition-colors">
            <Briefcase className="w-5 h-5 text-blue-600" />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-slate-600 line-clamp-2 mb-4">
          {career.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {career.skillsRequired.slice(0, 3).map((skill) => (
            <Badge key={skill} variant="secondary" className="text-xs">
              {skill}
            </Badge>
          ))}
          {career.skillsRequired.length > 3 && (
            <Badge variant="secondary" className="text-xs">
              +{career.skillsRequired.length - 3}
            </Badge>
          )}
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-slate-500">
              <TrendingUp className="w-4 h-4" />
              <Badge className={`text-xs ${getDemandColor(career.marketDemand)}`}>
                {career.marketDemand} Demand
              </Badge>
            </div>
          </div>
          <div className="flex items-center gap-1 text-slate-500">
            <GraduationCap className="w-4 h-4" />
            <span>KES {career.avgSalaryMin.toLocaleString()}+</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
