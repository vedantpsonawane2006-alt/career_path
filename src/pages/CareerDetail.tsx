import { useParams, Link } from "react-router-dom";
import { careers } from "@/data/careers";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Briefcase, TrendingUp, Users, BookOpen, Target, CheckCircle2, XCircle, Lightbulb } from "lucide-react";

const CareerDetail = () => {
  const { careerId } = useParams();
  const career = careers.find((c) => c.id === careerId);

  if (!career) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Career not found</h1>
          <Button asChild>
            <Link to="/streams">Back to Streams</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-12">
      {/* Header */}
      <section className="bg-gradient-hero py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Link
            to={`/stream/${career.stream}`}
            className="mb-6 inline-flex items-center gap-2 text-white font-medium hover:underline hover:opacity-95 transition"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Streams
          </Link>
          <div className="flex items-start gap-6">
            <div className="text-7xl">{career.icon}</div>
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-white mb-3">{career.title}</h1>
              <p className="text-lg text-white/90 mb-4">{career.description}</p>
              <div className="flex flex-wrap gap-3">
                <Badge className="bg-success text-success-foreground text-sm py-1.5 px-3">
                  <TrendingUp className="h-3.5 w-3.5 mr-1.5" />
                  {career.demand} Demand
                </Badge>
                <Badge className="bg-secondary text-secondary-foreground text-sm py-1.5 px-3">
                  <Users className="h-3.5 w-3.5 mr-1.5" />
                  {career.competition} Competition
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        {/* Eligibility & Salary Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                Eligibility & Requirements
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Stream</h4>
                <p className="text-muted-foreground">{career.eligibility.stream}</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Mandatory Subjects</h4>
                <div className="flex flex-wrap gap-2">
                  {career.eligibility.subjects.map((subject) => (
                    <Badge key={subject} variant="default">{subject}</Badge>
                  ))}
                </div>
              </div>
              {career.eligibility.optionalSubjects && (
                <div>
                  <h4 className="font-semibold mb-2">Optional Subjects (Recommended)</h4>
                  <div className="flex flex-wrap gap-2">
                    {career.eligibility.optionalSubjects.map((subject) => (
                      <Badge key={subject} variant="outline">{subject}</Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-primary" />
                Salary Range (India)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Entry Level (0-2 years)</span>
                  <span className="text-lg font-bold text-primary">{career.salary.entry}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">Mid-Level (3-7 years)</span>
                  <span className="text-lg font-bold text-secondary">{career.salary.mid}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">Senior Level (8+ years)</span>
                  <span className="text-lg font-bold text-success">{career.salary.senior}</span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground pt-2">
                *Salaries vary based on location, organization, skills, and specialization
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Career Roadmap */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              Career Roadmap
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {career.roadmap.map((step, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                    {index < career.roadmap.length - 1 && (
                      <div className="w-0.5 flex-1 bg-border my-2" />
                    )}
                  </div>
                  <div className="flex-1 pb-6">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-bold text-lg">{step.stage}</h4>
                      {step.duration && (
                        <Badge variant="outline" className="text-xs">{step.duration}</Badge>
                      )}
                    </div>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Courses & Entrance Exams */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Courses / Degrees Required</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {career.courses.map((course, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                    <span>{course}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {career.entranceExams && career.entranceExams.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Entrance Exams</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {career.entranceExams.map((exam, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Target className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>{exam}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Skills Required */}
        <Card>
          <CardHeader>
            <CardTitle>Skills You'll Need</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {career.skills.map((skill) => (
                <Badge key={skill} variant="secondary" className="text-sm py-2 px-3">
                  {skill}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pros & Cons */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-success">
                <CheckCircle2 className="h-5 w-5" />
                Pros / Advantages
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {career.pros.map((pro, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                    <span>{pro}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-destructive">
                <XCircle className="h-5 w-5" />
                Cons / Challenges
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {career.cons.map((con, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <XCircle className="h-5 w-5 text-destructive mt-0.5 flex-shrink-0" />
                    <span>{con}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Alternative Paths */}
        {career.alternativePaths && career.alternativePaths.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-primary" />
                Alternative Career Paths
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                If this path doesn't work out or you want to explore similar options, consider these careers:
              </p>
              <div className="flex flex-wrap gap-2">
                {career.alternativePaths.map((path) => (
                  <Badge key={path} variant="outline" className="text-sm py-2 px-3">
                    {path}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default CareerDetail;
