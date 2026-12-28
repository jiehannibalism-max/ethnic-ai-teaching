import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch, Router as WouterRouter } from "wouter";
import ErrorBoundary from "@/components/ErrorBoundary";
import Layout from "@/components/Layout";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { BASE } from "@/lib/manifest";

import Home from "@/pages/Home";
import Dashboard from "@/pages/Dashboard";
import Courses from "@/pages/Courses";
import Policy from "@/pages/Policy";
import Tools from "@/pages/Tools";
import International from "@/pages/International";
import Community from "@/pages/Community";
import Research from "@/pages/Research";
import About from "@/pages/About";
import Settings from "@/pages/Settings";
import StudentMonitor from "@/pages/StudentMonitor";
import AIAssistants from "@/pages/AIAssistants";
import ResourceLibrary from "@/pages/ResourceLibrary";
import NotFound from "@/pages/NotFound";

function Router() {
  return (
    <WouterRouter base={BASE}>
      <Layout>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/dashboard" component={Dashboard} />
          <Route path="/courses" component={Courses} />
          <Route path="/policy" component={Policy} />
          <Route path="/tools" component={Tools} />
          <Route path="/international" component={International} />
          <Route path="/community" component={Community} />
          <Route path="/research" component={Research} />
          <Route path="/about" component={About} />
          <Route path="/settings" component={Settings} />
          <Route path="/students" component={StudentMonitor} />
          <Route path="/assistants" component={AIAssistants} />
          <Route path="/resources" component={ResourceLibrary} />
          <Route component={NotFound} />
        </Switch>
      </Layout>
    </WouterRouter>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider delayDuration={300}>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
