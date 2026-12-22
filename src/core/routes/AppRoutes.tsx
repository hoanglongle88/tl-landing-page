import { Route, Routes } from "react-router";
import { SiteLayout } from "@/core/components/layouts/SiteLayout";
import { AboutPage } from "@/pages/about";
import { ContactPage } from "@/pages/contact";
import { ProjectsPage } from "@/pages/projects";
import { HomePage } from "@/pages/home";
import { NotFoundPage } from "@/pages/notFound";
import { PlaceholderPage } from "@/pages/placeholder";
import { ProductDetailPage } from "@/pages/products/ProductDetailPage";
import { ProductCategoryPage } from "@/pages/products/ProductCategoryPage";
import { ProductsPage } from "@/pages/products";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="gioi-thieu" element={<AboutPage />} />
        <Route path="du-an" element={<ProjectsPage />} />
        <Route path="san-pham" element={<ProductsPage />} />
        <Route path="san-pham/danh-muc/:categoryId" element={<ProductCategoryPage />} />
        <Route path="san-pham/:productSlug" element={<ProductDetailPage />} />
        <Route path="tin-tuc" element={<PlaceholderPage title="Tin tức" />} />
        <Route path="lien-he" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
