import Header from "@/components/Header";
import TechStack from "@/components/TechStack";
import Footer from "@/components/Footer";

const SolutionsPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        <TechStack />
      </main>
      <Footer />
    </div>
  );
};

export default SolutionsPage;
