import Header from "@/components/Header";
import Footer from "@/components/Footer";

const AboutPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in">About AI.Automation</h1>
            <div className="space-y-6 text-lg text-muted-foreground">
              <p className="animate-fade-in" style={{ animationDelay: '100ms' }}>
                AI.Automation is an enterprise AI systems firm dedicated to building intelligent systems 
                that power the future. We specialize in transforming ideas into production-ready products 
                through cutting-edge machine learning automation and full-stack engineering.
              </p>
              <p className="animate-fade-in" style={{ animationDelay: '200ms' }}>
                Our team of experts combines deep technical knowledge with practical business acumen to 
                deliver solutions that drive real results. From custom model development to MLOps and 
                deployment, we handle every aspect of your AI journey.
              </p>
              <h2 className="text-2xl font-bold text-foreground mt-8 mb-4 animate-slide-in-right" style={{ animationDelay: '300ms' }}>Our Mission</h2>
              <p className="animate-fade-in" style={{ animationDelay: '400ms' }}>
                To empower enterprises with intelligent automation that scales, performs reliably, and 
                delivers measurable business impact.
              </p>
              <h2 className="text-2xl font-bold text-foreground mt-8 mb-4 animate-slide-in-right" style={{ animationDelay: '500ms' }}>Why Choose Us</h2>
              <ul className="list-disc list-inside space-y-2">
                <li className="animate-fade-in hover:text-primary hover:translate-x-2 transition-all cursor-default" style={{ animationDelay: '600ms' }}>99.9% uptime across all deployed systems</li>
                <li className="animate-fade-in hover:text-primary hover:translate-x-2 transition-all cursor-default" style={{ animationDelay: '700ms' }}>Average model accuracy of 92%</li>
                <li className="animate-fade-in hover:text-primary hover:translate-x-2 transition-all cursor-default" style={{ animationDelay: '800ms' }}>Proven track record with enterprise clients</li>
                <li className="animate-fade-in hover:text-primary hover:translate-x-2 transition-all cursor-default" style={{ animationDelay: '900ms' }}>End-to-end expertise from prototype to production</li>
                <li className="animate-fade-in hover:text-primary hover:translate-x-2 transition-all cursor-default" style={{ animationDelay: '1000ms' }}>Security-first approach to AI development</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;
