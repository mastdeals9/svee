import { Suspense, lazy, useEffect } from "react";
import { Switch, Route, useRoute, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { I18nProvider } from "@/lib/i18n";
import { Layout } from "@/components/Layout";

const Home = lazy(() => import("@/pages/Home"));
const About = lazy(() => import("@/pages/About"));
const Profile = lazy(() => import("@/pages/Profile"));
const Products = lazy(() => import("@/pages/Products"));
const ProductCategory = lazy(() => import("@/pages/ProductCategory"));
const ProductLanding = lazy(() => import("@/pages/ProductLanding"));
const ProductDetail = lazy(() => import("@/pages/ProductDetail"));
const Services = lazy(() => import("@/pages/Services"));
const Contact = lazy(() => import("@/pages/Contact"));
const NotFound = lazy(() => import("@/pages/not-found"));

const LANDING_SLUGS = new Set([
  'soybean-meal-soyameal-indonesia',
  'rice-ddgs-indonesia',
  'rapeseed-meal-canola-meal-indonesia',
  'yellow-maize-feed-corn-indonesia',
  'corn-grits-maize-grits-india',
  'rice-grits-indonesia',
  'corn-flour-india',
  'rice-flour-india',
  'groundnut-kernels-peanuts-india',
  'liquid-glucose-india',
]);

function ProductSlugRouter() {
  const [, params] = useRoute('/products/:slug');
  const slug = params?.slug ?? '';
  if (LANDING_SLUGS.has(slug)) return <ProductLanding />;
  return <ProductCategory />;
}

function ScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location]);

  return null;
}

function RouteFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="h-8 w-8 border-2 border-muted-foreground/30 border-t-foreground rounded-full animate-spin" aria-label="Loading" />
    </div>
  );
}

function Router() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/profile" component={Profile} />
        <Route path="/import-support" component={Services} />
        <Route path="/products" component={Products} />
        <Route path="/products/:categorySlug/:productId" component={ProductDetail} />
        <Route path="/products/:slug" component={ProductSlugRouter} />
        <Route path="/services" component={Services} />
        <Route path="/contact" component={Contact} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <I18nProvider>
        <TooltipProvider>
          <Layout>
            <ScrollToTop />
            <Router />
          </Layout>
          <Toaster />
        </TooltipProvider>
      </I18nProvider>
    </QueryClientProvider>
  );
}

export default App;
