import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import GlobalStyles from './styles/GlobalStyles';
import theme from './styles/theme';

// Pages
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import StudyPage from './pages/StudyPage';
import SimulationsListPage from './pages/SimulationsListPage';
import SimulationPage from './pages/SimulationPage';
import ReportsPage from './pages/ReportsPage';
import VideoLessonsPage from './pages/VideoLessonsPage';
import VideoPlayerPage from './pages/VideoPlayerPage';
import ProfilePage from './pages/ProfilePage';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/estudo" element={<StudyPage />} />
          <Route path="/simulados" element={<SimulationsListPage />} />
          <Route path="/simulados/:id" element={<SimulationPage />} />
          <Route path="/relatorios" element={<ReportsPage />} />
          <Route path="/videoaulas" element={<VideoLessonsPage />} />
          <Route path="/videoaulas/:id" element={<VideoPlayerPage />} />
          <Route path="/perfil" element={<ProfilePage />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
