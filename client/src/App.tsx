import { useEffect } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { initGA } from "@/lib/analytics";
import { initPostHog } from "@/lib/posthog";
import { useAnalytics } from "@/hooks/use-analytics";
import { useRouteScroll } from "@/hooks/use-route-scroll";
import Home from "@/pages/Home";
import ToolDetailPage from "@/pages/ToolDetailPage";
import CategoryPage from "@/pages/CategoryPage";
import SubcategoryPage from "@/pages/SubcategoryPage";
import Landscape from "@/pages/Landscape";
import About from "@/pages/About";
import Submit from "@/pages/Submit";
import Verified from "@/pages/Verified";
import BlogIndex from "@/pages/BlogIndex";
import BlogPostPage from "@/pages/BlogPostPage";
import NotFound from "@/pages/not-found";

function Router() {
  useAnalytics();
  useRouteScroll();
  
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/tools/:slug" component={ToolDetailPage} />
      <Route path="/category/:slug/:subcategory" component={SubcategoryPage} />
      <Route path="/category/:slug" component={CategoryPage} />
      <Route path="/landscape" component={Landscape} />
      <Route path="/about" component={About} />
      <Route path="/submit" component={Submit} />
      <Route path="/verified" component={Verified} />
      <Route path="/blog" component={BlogIndex} />
      <Route path="/blog/:slug" component={BlogPostPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  useEffect(() => {
    // Both init helpers fall back to a default key when the env var is
    // absent, so call them unconditionally and let them decide.
    initGA();
    initPostHog();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
