import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import GlobalStyles from './styles/GlobalStyles';
import theme from './styles/theme';
import { AuthProvider } from './contexts/AuthContext';
import PrivateRoute from './components/PrivateRoute';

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
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <DashboardPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/estudo"
              element={
                <PrivateRoute>
                  <StudyPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/simulados"
              element={
                <PrivateRoute>
                  <SimulationsListPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/simulados/:id"
              element={
                <PrivateRoute>
                  <SimulationPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/relatorios"
              element={
                <PrivateRoute>
                  <ReportsPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/videoaulas"
              element={
                <PrivateRoute>
                  <VideoLessonsPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/videoaulas/:id"
              element={
                <PrivateRoute>
                  <VideoPlayerPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/perfil"
              element={
                <PrivateRoute>
                  <ProfilePage />
                </PrivateRoute>
              }
            />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
