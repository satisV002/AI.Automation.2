import { Card } from "@/components/ui/card";

const techStack = [
  {
    category: "ML Frameworks",
    items: [
      { name: "TensorFlow", use: "Training & custom architectures" },
      { name: "PyTorch", use: "Research & production models" },
      { name: "Hugging Face", use: "Fine-tune & host models" },
    ],
  },
  {
    category: "LLM & Agents",
    items: [
      { name: "LangChain", use: "LLM orchestration & workflows" },
      { name: "OpenAI", use: "GPT integration & embeddings" },
    ],
  },
  {
    category: "Cloud & Infrastructure",
    items: [
      { name: "AWS", use: "S3, Lambda, SageMaker" },
      { name: "GCP", use: "Vertex AI, BigQuery" },
      { name: "Azure", use: "ML Studio, Cognitive Services" },
      { name: "Kubernetes", use: "Orchestration & autoscaling" },
      { name: "Docker", use: "Reproducible deployment" },
      { name: "Terraform", use: "Infra-as-code" },
    ],
  },
  {
    category: "Data & Streaming",
    items: [
      { name: "Kafka", use: "Streaming & eventing" },
      { name: "Postgres", use: "Transactional data" },
      { name: "MongoDB", use: "Document store" },
      { name: "Redis", use: "Caching & pub/sub" },
      { name: "Neo4j", use: "Knowledge graphs" },
    ],
  },
  {
    category: "Monitoring & CI/CD",
    items: [
      { name: "Prometheus", use: "Metrics collection" },
      { name: "Grafana", use: "Visualization & alerts" },
      { name: "OpenTelemetry", use: "Distributed tracing" },
      { name: "GitHub Actions", use: "Automated pipelines" },
    ],
  },
];

const TechStack = () => {
  return (
    <section id="solutions" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <span className="inline-block px-4 py-1.5 mb-4 text-xs font-medium text-primary bg-primary/10 rounded-full border border-primary/20 animate-scale-in">
            Technology Stack
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground animate-fade-in" style={{ animationDelay: '100ms' }}>
            Built on Battle-Tested Technologies
          </h2>
          <p className="text-lg text-muted-foreground animate-fade-in" style={{ animationDelay: '200ms' }}>
            We leverage industry-leading tools to deliver scalable, reliable AI
            solutions.
          </p>
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {techStack.map((category, index) => (
            <Card
              key={index}
              className="p-6 gradient-card border-border hover:border-primary/40 transition-all duration-500 hover:shadow-glow hover:-translate-y-1 animate-fade-in group/card"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <h3 className="text-lg font-semibold mb-4 text-foreground flex items-center gap-2">
                <span className="w-1 h-6 bg-primary rounded group-hover/card:h-8 transition-all duration-300" />
                {category.category}
              </h3>
              <ul className="space-y-3">
                {category.items.map((item, idx) => (
                  <li key={idx} className="group/item animate-fade-in" style={{ animationDelay: `${index * 150 + idx * 50}ms` }}>
                    <div className="flex items-start gap-2 cursor-pointer">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0 group-hover/item:scale-[2] group-hover/item:shadow-glow transition-all duration-300" />
                      <div className="group-hover/item:translate-x-1 transition-transform duration-300">
                        <span className="font-medium text-foreground text-sm group-hover/item:text-primary transition-colors">
                          {item.name}
                        </span>
                        <p className="text-xs text-muted-foreground mt-0.5 group-hover/item:text-foreground transition-colors">
                          {item.use}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
