import {
  Brain,
  Cpu,
  Link2,
  Eye,
  MessageSquare,
  Smartphone,
  Database,
  Cloud,
  GitBranch,
  Shield,
  Bot,
  BarChart3,
} from "lucide-react";
import { Card } from "@/components/ui/card";

const services = [
  {
    icon: Brain,
    title: "AI / ML & Deep Learning",
    description:
      "Custom model development for predictive & generative systems with state-of-the-art architectures.",
  },
  {
    icon: Cpu,
    title: "MLOps & Model Deployment",
    description:
      "Containers, monitoring, A/B testing, continuous retraining for production ML at scale.",
  },
  {
    icon: Link2,
    title: "LangChain & LLM Applications",
    description:
      "Agent orchestration, retrieval-augmented generation, secure prompt pipelines for enterprise LLMs.",
  },
  {
    icon: Eye,
    title: "Computer Vision",
    description:
      "Image/video inference, active learning pipelines, and real-time detection systems.",
  },
  {
    icon: MessageSquare,
    title: "Natural Language Processing",
    description:
      "Intent extraction, summarization, sentiment analysis, and conversational AI automation.",
  },
  {
    icon: Smartphone,
    title: "Edge & IoT",
    description:
      "Sensor data aggregation, TinyML for low-power devices, edge inference optimization.",
  },
  {
    icon: Database,
    title: "Data Engineering",
    description:
      "ETL pipelines, lakehouse design, streaming architectures for high-volume data processing.",
  },
  {
    icon: Cloud,
    title: "Cloud Architecture",
    description:
      "Cloud-native design on AWS/GCP/Azure with auto-scaling, security, and cost optimization.",
  },
  {
    icon: GitBranch,
    title: "DevOps & CI/CD",
    description:
      "Automated build/test/deploy pipelines, infrastructure-as-code, containerized workflows.",
  },
  {
    icon: Shield,
    title: "Cybersecurity & Secure ML",
    description:
      "Threat modeling, secure inference, model watermarking, adversarial robustness testing.",
  },
  {
    icon: Bot,
    title: "Robotics & Automation",
    description:
      "Orchestration systems, simulation-to-real transfer, autonomous agent coordination.",
  },
  {
    icon: BarChart3,
    title: "Business Intelligence & Dashboards",
    description:
      "KPI pipelines, anomaly detection, real-time analytics for data-driven decision making.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <span className="inline-block px-4 py-1.5 mb-4 text-xs font-medium text-primary bg-primary/10 rounded-full border border-primary/20 animate-scale-in">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground animate-fade-in" style={{ animationDelay: '100ms' }}>
            End-to-End AI & Engineering Solutions
          </h2>
          <p className="text-lg text-muted-foreground animate-fade-in" style={{ animationDelay: '200ms' }}>
            From ideation to production, we deliver enterprise-grade systems
            built on cutting-edge technology.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="p-6 gradient-card border-border hover:border-primary/40 transition-all duration-300 group hover:shadow-glow hover:-translate-y-1 animate-fade-in cursor-pointer"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 group-hover:shadow-glow">
                  <Icon className="w-6 h-6 text-primary group-hover:animate-pulse-glow" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {service.description}
                </p>
                <a
                  href="#contact"
                  className="text-sm font-medium text-primary hover:text-primary/80 transition-colors inline-flex items-center gap-1 group/link"
                >
                  Learn more
                  <span className="group-hover/link:translate-x-1 transition-transform inline-block">
                    →
                  </span>
                </a>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
