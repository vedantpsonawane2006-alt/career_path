import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { GraduationCap, TrendingUp, Users, Target } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute top-4 left-4 sm:left-8">
          <Link to="/">
            <div className="flex flex-col items-start hover:opacity-80 transition-opacity">
              <div className="flex items-center gap-2 text-white font-bold text-xl">
                <GraduationCap className="h-6 w-6" />
                CareerPath
              </div>
              <p className="text-sm text-white/70 ml-8">
                Discover your perfect career path
              </p>
            </div>

          </Link>
        </div>
        <div className="absolute inset-0 bg-grid-white/10 bg-[size:20px_20px]" />
        <div className="relative max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full mb-6 text-sm font-medium">
            <GraduationCap className="h-4 w-4" />
            India's Most Comprehensive Career Guide
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Your Future Starts with the
            <br />
            <span className="text-secondary">Right Choice</span>
          </h1>
          <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            Navigate your career journey after 10th grade with confidence. Explore streams, discover careers,
            understand roadmaps, and make informed decisions about your future.
          </p>
          <div className="flex justify-center">
            <Button
              asChild
              size="lg"
              className="bg-white text-primary hover:bg-white/90 shadow-lg font-semibold"
            >
              <Link to="/streams">Explore Career Streams</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Why Choose CareerPath?</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We provide comprehensive, research-backed information to help students make the best career decisions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <GraduationCap className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>5 Major Streams</CardTitle>
              <CardDescription>
                Complete information on Science (PCM/PCB), Commerce, Arts, and Vocational paths
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:border-secondary transition-colors">
            <CardHeader>
              <div className="h-12 w-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                <Target className="h-6 w-6 text-secondary" />
              </div>
              <CardTitle>50+ Career Options</CardTitle>
              <CardDescription>
                Detailed roadmaps, salary info, and requirements for diverse career paths
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:border-success transition-colors">
            <CardHeader>
              <div className="h-12 w-12 bg-success/10 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-success" />
              </div>
              <CardTitle>Real Salary Data</CardTitle>
              <CardDescription>
                Accurate salary ranges from entry to senior levels for informed decisions
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:border-accent transition-colors">
            <CardHeader>
              <div className="h-12 w-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-accent" />
              </div>
              <CardTitle>Expert Guidance</CardTitle>
              <CardDescription>
                Research-backed insights on demand, competition, and growth prospects
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Plan Your Future?</h2>
          <p className="text-muted-foreground text-lg mb-8">
            Start exploring career streams and find the perfect path that aligns with your interests and goals
          </p>
          <Button asChild size="lg" className="font-semibold">
            <Link to="/streams">Get Started Now</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;
