import { useParams, Link } from "react-router-dom";
import { streams } from "@/data/streams";
import { careers } from "@/data/careers";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, TrendingUp, Users, Briefcase } from "lucide-react";

const StreamDetail = () => {
  const { streamId } = useParams();
  const stream = streams.find((s) => s.id === streamId);
  const streamCareers = careers.filter((c) => c.stream === streamId);

  if (!stream) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Stream not found</h1>
          <Button asChild>
            <Link to="/streams">Back to Streams</Link>
          </Button>
        </div>
      </div>
    );
  }

  const getDemandColor = (demand: string) => {
    switch (demand) {
      case "High":
        return "bg-success text-success-foreground";
      case "Medium":
        return "bg-secondary text-secondary-foreground";
      case "Low":
        return "bg-muted text-muted-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getCompetitionColor = (competition: string) => {
    switch (competition) {
      case "High":
        return "bg-destructive text-destructive-foreground";
      case "Medium":
        return "bg-secondary text-secondary-foreground";
      case "Low":
        return "bg-success text-success-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className={`bg-gradient-to-br ${stream.color} py-12 px-4 sm:px-6 lg:px-8`}>
        <div className="max-w-7xl mx-auto">
          <Link to="/streams" className="text-white hover:underline transition-all inline-flex items-center gap-2 mb-6 text-lg font-semibold">
            <ArrowLeft className="h-5 w-5" />
            Back to Streams
          </Link>
          <div className="text-6xl mb-4">{stream.icon}</div>
          <h1 className="text-4xl font-bold text-white mb-4">{stream.name}</h1>
          <p className="text-lg text-white/90 max-w-3xl">{stream.description}</p>
        </div>
      </section>

      {/* Subject Requirements */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b">
        <h2 className="text-2xl font-bold mb-4">Subject Requirements</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Mandatory Subjects</CardTitle>
              <CardDescription>You must study these subjects in 11th & 12th</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {stream.subjects.mandatory.map((subject) => (
                  <Badge key={subject} variant="default" className="text-sm py-1.5 px-3">
                    {subject}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Optional Subjects</CardTitle>
              <CardDescription>Choose these to expand your opportunities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {stream.subjects.optional.map((subject) => (
                  <Badge key={subject} variant="outline" className="text-sm py-1.5 px-3">
                    {subject}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Career Options */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-8">Career Options in {stream.name}</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {streamCareers.map((career) => (
            <Link key={career.id} to={`/career/${career.id}`}>
              <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary cursor-pointer">
                <CardHeader>
                  <div className="text-4xl mb-3">{career.icon}</div>
                  <CardTitle className="text-xl mb-2">{career.title}</CardTitle>
                  <CardDescription className="line-clamp-2">{career.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Briefcase className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">Entry: {career.salary.entry}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge className={getDemandColor(career.demand)}>
                      <TrendingUp className="h-3 w-3 mr-1" />
                      {career.demand} Demand
                    </Badge>
                    <Badge className={getCompetitionColor(career.competition)}>
                      <Users className="h-3 w-3 mr-1" />
                      {career.competition} Competition
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default StreamDetail;
