import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainLayout from "@/components/layout/MainLayout";
import Dashboard from "@/pages/Dashboard";
import GrottoArchive from "@/pages/GrottoArchive";
import DiseaseMonitor from "@/pages/DiseaseMonitor";
import EnvironmentMonitor from "@/pages/EnvironmentMonitor";
import RestorationManagement from "@/pages/RestorationManagement";
import VisitorControl from "@/pages/VisitorControl";
import DigitalArchive from "@/pages/DigitalArchive";
import ResearchArchive from "@/pages/ResearchArchive";
import WarningCenter from "@/pages/WarningCenter";
import ProtectionArchive from "@/pages/ProtectionArchive";

export default function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/grottoes" element={<GrottoArchive />} />
          <Route path="/disease" element={<DiseaseMonitor />} />
          <Route path="/environment" element={<EnvironmentMonitor />} />
          <Route path="/restoration" element={<RestorationManagement />} />
          <Route path="/visitors" element={<VisitorControl />} />
          <Route path="/digital" element={<DigitalArchive />} />
          <Route path="/research" element={<ResearchArchive />} />
          <Route path="/warnings" element={<WarningCenter />} />
          <Route path="/archive" element={<ProtectionArchive />} />
          <Route path="*" element={<Dashboard />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}
