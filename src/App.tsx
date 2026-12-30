import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { CategoriesSection } from "./components/CategoriesSection";
import { OpenRolesSection } from "./components/OpenRolesSection";
import { ProcessAndBenefits } from "./components/ProcessAndBenefits";
import { ApplySection } from "./components/ApplySection";
import { FaqSection } from "./components/FaqSection";
import { Footer } from "./components/Footer";

export function App() {
  const [selectedRole, setSelectedRole] = useState("UI/UX Designer (Figma)");
  const [selectedCategory, setSelectedCategory] = useState("UI/UX & Product Design");

  const scrollToApply = () => {
    const el = document.getElementById("apply");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSelectCategory = (categoryName: string) => {
    setSelectedCategory(categoryName);
    setSelectedRole("General ZDOTS Talent Pool");
    scrollToApply();
  };

  const handleSelectRole = (roleTitle: string, categoryName: string) => {
    setSelectedRole(roleTitle);
    setSelectedCategory(categoryName);
    scrollToApply();
  };

  return (
    <div className="flex min-h-screen flex-col bg-surface text-ink">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <CategoriesSection onSelectCategory={handleSelectCategory} />
        <OpenRolesSection onSelectRole={handleSelectRole} />
        <ProcessAndBenefits />
        <ApplySection selectedRole={selectedRole} selectedCategory={selectedCategory} />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
