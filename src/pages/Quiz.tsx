import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { ArrowLeft, Lightbulb } from "lucide-react";

const Quiz = () => {
  return (
    <div className="min-h-screen bg-background">
      <section className="bg-gradient-hero py-12 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute top-4 left-4 sm:left-8">
          <Link to="/" className="text-white hover:opacity-80 transition-opacity flex items-center gap-2">
            <ArrowLeft className="h-5 w-5" />
            <span className="font-semibold">Home</span>
          </Link>
        </div>
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full mb-6">
            <Lightbulb className="h-4 w-4" />
            Career Guidance Quiz
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">Find Your Perfect Stream</h1>
          <p className="text-lg text-white/90">
            Take our interactive quiz to discover which stream aligns best with your interests and strengths
          </p>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <Card className="text-center">
          <CardHeader>
            <CardTitle className="text-2xl">Quiz Coming Soon!</CardTitle>
            <CardDescription className="text-base">
              We're building an intelligent career assessment tool that will help you make the right choice based on your:
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <ul className="text-left space-y-3 max-w-2xl mx-auto">
              <li className="flex items-start gap-3">
                <span className="text-primary text-2xl">✓</span>
                <span><strong>Interests & Passions</strong> - What subjects excite you?</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary text-2xl">✓</span>
                <span><strong>Strengths & Aptitude</strong> - Where do your natural abilities lie?</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary text-2xl">✓</span>
                <span><strong>Career Goals</strong> - What kind of future do you envision?</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary text-2xl">✓</span>
                <span><strong>Learning Style</strong> - How do you prefer to learn and work?</span>
              </li>
            </ul>
            <div className="pt-4">
              <p className="text-muted-foreground mb-6">
                In the meantime, explore all available streams to get a comprehensive understanding
              </p>
              <Button asChild size="lg">
                <Link to="/streams">Explore All Streams</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

export default Quiz;
