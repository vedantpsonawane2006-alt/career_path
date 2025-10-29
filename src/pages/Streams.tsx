import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { streams } from "@/data/streams";
import { ArrowLeft, ArrowRight } from "lucide-react";

const Streams = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-hero py-12 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute top-4 left-4 sm:left-8">
          <Link to="/" className="text-white hover:opacity-80 transition-opacity flex items-center gap-2">
            <ArrowLeft className="h-5 w-5" />
            <span className="font-semibold">Home</span>
          </Link>
        </div>
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Choose Your Stream</h1>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Select a stream after 10th grade to explore career opportunities, required subjects, and detailed roadmaps
          </p>
        </div>
      </section>

      {/* Streams Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {streams.map((stream) => (
            <Link key={stream.id} to={`/stream/${stream.id}`}>
              <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary cursor-pointer">
                <CardHeader>
                  <div className={`text-6xl mb-4 bg-gradient-to-br ${stream.color} bg-clip-text text-transparent`}>
                    {stream.icon}
                  </div>
                  <CardTitle className="text-2xl mb-2">{stream.name}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {stream.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-sm mb-2 text-muted-foreground">Mandatory Subjects</h4>
                      <div className="flex flex-wrap gap-2">
                        {stream.subjects.mandatory.map((subject) => (
                          <Badge key={subject} variant="default">
                            {subject}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm mb-2 text-muted-foreground">Optional Subjects</h4>
                      <div className="flex flex-wrap gap-2">
                        {stream.subjects.optional.map((subject) => (
                          <Badge key={subject} variant="outline">
                            {subject}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-primary font-medium pt-2">
                      <span>Explore Careers</span>
                      <ArrowRight className="h-4 w-4" />
                    </div>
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

export default Streams;
