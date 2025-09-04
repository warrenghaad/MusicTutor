import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Dashboard from "@/pages/new-dashboard";
import GuitarLesson from "@/pages/guitar-lesson";
import PianoLesson from "@/pages/piano-lesson";
import BanjoLesson from "@/pages/banjo-lesson";
import MelodicHarmonyPage from "@/pages/melodic-harmony";
import ProgressionsPage from "@/pages/progressions";
import RecordingPage from "@/pages/recording";
import TransformationsPage from "@/pages/transformations";
import PracticePage from "@/pages/practice";
import CollectionPage from "@/pages/collection";
import NasPage from "@/pages/nas";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/guitar/:lessonId?" component={GuitarLesson} />
      <Route path="/piano/:lessonId?" component={PianoLesson} />
      <Route path="/banjo/:lessonId?" component={BanjoLesson} />
      <Route path="/melody/:lessonId?" component={MelodicHarmonyPage} />
      <Route path="/progressions" component={ProgressionsPage} />
      <Route path="/recording" component={RecordingPage} />
      <Route path="/transformations" component={TransformationsPage} />
      <Route path="/practice" component={PracticePage} />
      <Route path="/collection" component={CollectionPage} />
      <Route path="/nas" component={NasPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
