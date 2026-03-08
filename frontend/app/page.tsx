import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function Home() {
  return (
    <div className="flex-1 flex items-center justify-center p-8">
      <div className="max-w-2xl text-center space-y-8">
        <div>
          <h1 className="text-6xl font-bold mb-4 gradient-text">
            Focus Forward
          </h1>
          <p className="text-xl text-slate-400">
            AI-powered adaptive learning that responds to your engagement in real-time
          </p>
        </div>
        
        <Card hover className="p-8">
          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-3xl font-bold text-indigo-400">Real-time</div>
                <div className="text-sm text-slate-400">Engagement Detection</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-400">AI-Powered</div>
                <div className="text-sm text-slate-400">Interventions</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-pink-400">Adaptive</div>
                <div className="text-sm text-slate-400">Content Flow</div>
              </div>
            </div>
            
            <Link href="/setup">
              <Button size="lg" className="w-full">
                Start Learning Session
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
