import { Route, Routes } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import HomePage from "@/pages/home";
import AboutPage from "@/pages/about-me";
import PortfolioPage from "@/pages/portfolio";
import PortfolioDetailsPage from "@/pages/portfolio-details";
import BlogPage from "@/pages/blog";
import BlogDetailsPage from "@/pages/blog-details";
import ContactPage from "@/pages/contact";
import Contact2Page from "@/pages/contact-2";
import PricingPage from "@/pages/pricing";
import NotFoundPage from "@/pages/not-found";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about-me" element={<AboutPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route
          path="/portfolio-details-1"
          element={<PortfolioDetailsPage />}
        />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog-details" element={<BlogDetailsPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/contact-2" element={<Contact2Page />} />
      </Route>
      <Route element={<MainLayout />}>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
