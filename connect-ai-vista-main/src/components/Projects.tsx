import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, FileText } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Predictive Maintenance System",
    industry: "Manufacturing",
    description:
      "Real-time anomaly detection reducing downtime by 40% using computer vision and sensor fusion.",
    tags: ["TensorFlow", "Kubernetes", "AWS"],
    kpi: "40% downtime reduction",
    image: "manufacturing",
  },
  {
    id: 2,
    title: "Customer Intent Engine",
    industry: "E-commerce",
    description:
      "NLP-powered recommendation system increasing conversion rates by 28% through behavior prediction.",
    tags: ["LangChain", "PyTorch", "Redis"],
    kpi: "+28% conversion",
    image: "ecommerce",
  },
  {
    id: 3,
    title: "Fraud Detection Pipeline",
    industry: "Finance",
    description:
      "Real-time transaction monitoring with graph neural networks achieving 99.2% accuracy.",
    tags: ["Neo4j", "Kafka", "GCP"],
    kpi: "99.2% accuracy",
    image: "finance",
  },
  {
    id: 4,
    title: "Automated Quality Control",
    industry: "Manufacturing",
    description:
      "Computer vision system for defect detection processing 10K images/hour with 95% precision.",
    tags: ["YOLO", "Edge AI", "Docker"],
    kpi: "10K img/hr",
    image: "quality",
  },
  {
    id: 5,
    title: "Clinical Decision Support",
    industry: "Healthcare",
    description:
      "HIPAA-compliant diagnostic assistant reducing diagnosis time by 35% using multi-modal learning.",
    tags: ["Hugging Face", "Azure", "Terraform"],
    kpi: "-35% diagnosis time",
    image: "healthcare",
  },
  {
    id: 6,
    title: "Supply Chain Optimizer",
    industry: "Logistics",
    description:
      "ML-powered demand forecasting and route optimization cutting costs by $2M annually.",
    tags: ["Prophet", "Postgres", "CI/CD"],
    kpi: "$2M savings/year",
    image: "logistics",
  },
];

const industries = ["All", "Manufacturing", "E-commerce", "Finance", "Healthcare", "Logistics"];

const Projects = () => {
  const [filter, setFilter] = useState("All");

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.industry === filter);

  return (
    <section id="projects" className="py-20 lg:py-32 bg-card/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 animate-fade-in">
          <span className="inline-block px-4 py-1.5 mb-4 text-xs font-medium text-primary bg-primary/10 rounded-full border border-primary/20 animate-scale-in">
            Case Studies
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground animate-fade-in" style={{ animationDelay: '100ms' }}>
            Proven Results Across Industries
          </h2>
          <p className="text-lg text-muted-foreground animate-fade-in" style={{ animationDelay: '200ms' }}>
            Real-world impact delivered through production AI systems.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {industries.map((industry) => (
            <Button
              key={industry}
              variant={filter === industry ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(industry)}
              className="transition-all"
            >
              {industry}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <Card
              key={project.id}
              className="overflow-hidden gradient-card border-border hover:border-primary/40 transition-all duration-500 group hover:shadow-glow hover:-translate-y-2 animate-scale-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Project Image Placeholder */}
              <div className="h-48 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center relative overflow-hidden group-hover:from-primary/30 group-hover:to-primary/10 transition-all duration-500">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAgTSAwIDIwIEwgNDAgMjAgTSAyMCAwIEwgMjAgNDAgTSAwIDMwIEwgNDAgMzAgTSAzMCAwIEwgMzAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgxNiwxODUsMTI5LDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-50 group-hover:opacity-70 transition-opacity" />
                <span className="text-6xl opacity-20 group-hover:scale-125 group-hover:opacity-30 transition-all duration-500 group-hover:animate-float">
                  {project.id}
                </span>
              </div>

              <div className="p-6">
                {/* Industry Badge */}
                <Badge variant="outline" className="mb-3 border-primary/30 text-primary">
                  {project.industry}
                </Badge>

                {/* Title & Description */}
                <h3 className="text-xl font-semibold mb-2 text-foreground">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs rounded bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* KPI Highlight */}
                <div className="mb-4 p-3 rounded-lg bg-primary/10 border border-primary/20">
                  <span className="text-sm font-semibold text-primary">
                    {project.kpi}
                  </span>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1 group-hover:border-primary/60 transition-all">
                    <ExternalLink className="w-4 h-4 mr-1 group-hover:rotate-12 transition-transform" />
                    Live Demo
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 group-hover:border-primary/60 transition-all">
                    <FileText className="w-4 h-4 mr-1 group-hover:scale-110 transition-transform" />
                    Case Study
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
