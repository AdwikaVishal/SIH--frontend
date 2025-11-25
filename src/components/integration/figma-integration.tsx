'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Figma, Globe } from 'lucide-react';

export default function FigmaIntegration() {
  const handleFigmaRedirect = () => {
    window.open('https://flight-relate-68944258.figma.site', '_blank');
  };

  const handleVercelRedirect = () => {
    window.open('https://beneficiary-credit-scoring.vercel.app', '_blank');
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Figma className="h-5 w-5" />
            Design Integration
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 border rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold">Figma Design System</h3>
                <Badge variant="default">Active</Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Complete UI/UX design for UDAAN! credit scoring system
              </p>
              <Button onClick={handleFigmaRedirect} className="w-full">
                <ExternalLink className="h-4 w-4 mr-2" />
                View Figma Design
              </Button>
            </div>

            <div className="p-4 border rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold">Vercel Deployment</h3>
                <Badge variant="default">Live</Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Production deployment of credit scoring system
              </p>
              <Button onClick={handleVercelRedirect} className="w-full" variant="outline">
                <Globe className="h-4 w-4 mr-2" />
                View Live Demo
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}