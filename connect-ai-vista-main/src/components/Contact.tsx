import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { Mail, Phone, MapPin } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    projectType: "",
    budget: "",
    message: "",
    gdprConsent: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.gdprConsent) {
      toast.error("Please accept the privacy policy to continue.");
      return;
    }
    toast.success("Thank you! We'll be in touch within 24 hours.");
    setFormData({
      name: "",
      company: "",
      email: "",
      phone: "",
      projectType: "",
      budget: "",
      message: "",
      gdprConsent: false,
    });
  };

  return (
    <section id="contact" className="py-20 lg:py-32 bg-card/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Contact Info */}
          <div className="animate-fade-in">
            <span className="inline-block px-4 py-1.5 mb-4 text-xs font-medium text-primary bg-primary/10 rounded-full border border-primary/20 animate-scale-in">
              Get In Touch
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground animate-fade-in" style={{ animationDelay: '100ms' }}>
              Let's Build Something Intelligent Together
            </h2>
            <p className="text-lg text-muted-foreground mb-8 animate-fade-in" style={{ animationDelay: '200ms' }}>
              Schedule a consultation to discuss your AI & automation needs. Our
              experts are ready to help transform your ideas into reality.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3 group cursor-pointer animate-fade-in hover:translate-x-2 transition-all" style={{ animationDelay: '300ms' }}>
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 group-hover:scale-110 transition-all">
                  <Mail className="w-5 h-5 text-primary group-hover:animate-pulse-glow" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Email</p>
                  <a
                    href="mailto:support@ai.automation"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    support@ai.automation
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 group cursor-pointer animate-fade-in hover:translate-x-2 transition-all" style={{ animationDelay: '400ms' }}>
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 group-hover:scale-110 transition-all">
                  <Phone className="w-5 h-5 text-primary group-hover:animate-pulse-glow" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Phone</p>
                  <a
                    href="tel:+911234567890"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    +91-1234567890
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 group cursor-pointer animate-fade-in hover:translate-x-2 transition-all" style={{ animationDelay: '500ms' }}>
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 group-hover:scale-110 transition-all">
                  <MapPin className="w-5 h-5 text-primary group-hover:animate-pulse-glow" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Office</p>
                  <p className="text-muted-foreground">
                    123 Innovation Drive, Tech Park
                    <br />
                    Bangalore, Karnataka 560001
                  </p>
                </div>
              </div>
            </div>

            <Button size="lg" variant="outline" className="w-full sm:w-auto hover:scale-105 hover:shadow-glow transition-all animate-fade-in" style={{ animationDelay: '600ms' }}>
              Schedule a Demo via Calendly
            </Button>
          </div>

          {/* Right: Contact Form */}
          <Card className="p-8 gradient-card border-border shadow-elevated hover:shadow-glow transition-all duration-500 animate-scale-in" style={{ animationDelay: '300ms' }}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="company">Company *</Label>
                  <Input
                    id="company"
                    required
                    value={formData.company}
                    onChange={(e) =>
                      setFormData({ ...formData, company: e.target.value })
                    }
                    className="mt-1.5"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="mt-1.5"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="projectType">Project Type *</Label>
                  <Select
                    value={formData.projectType}
                    onValueChange={(value) =>
                      setFormData({ ...formData, projectType: value })
                    }
                  >
                    <SelectTrigger className="mt-1.5">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent className="bg-card z-50">
                      <SelectItem value="ml">ML Model Development</SelectItem>
                      <SelectItem value="mlops">MLOps & Deployment</SelectItem>
                      <SelectItem value="llm">LLM Application</SelectItem>
                      <SelectItem value="data">Data Engineering</SelectItem>
                      <SelectItem value="cloud">Cloud Architecture</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="budget">Budget Range</Label>
                  <Select
                    value={formData.budget}
                    onValueChange={(value) =>
                      setFormData({ ...formData, budget: value })
                    }
                  >
                    <SelectTrigger className="mt-1.5">
                      <SelectValue placeholder="Select budget" />
                    </SelectTrigger>
                    <SelectContent className="bg-card z-50">
                      <SelectItem value="50k">$50K - $100K</SelectItem>
                      <SelectItem value="100k">$100K - $250K</SelectItem>
                      <SelectItem value="250k">$250K - $500K</SelectItem>
                      <SelectItem value="500k">$500K+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="message">Message *</Label>
                <Textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="mt-1.5"
                />
              </div>

              <div className="flex items-start gap-2">
                <Checkbox
                  id="gdpr"
                  checked={formData.gdprConsent}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, gdprConsent: checked as boolean })
                  }
                />
                <Label htmlFor="gdpr" className="text-sm text-muted-foreground cursor-pointer">
                  I agree to the privacy policy and consent to data processing
                  for communication purposes. *
                </Label>
              </div>

              <Button type="submit" size="lg" className="w-full shadow-glow hover:scale-105 hover:shadow-elevated transition-all duration-300">
                Send Message
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
