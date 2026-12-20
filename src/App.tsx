import { Routes, Route } from 'react-router-dom';
import { AppLayout } from './components/AppLayout';
import Dashboard from './pages/Dashboard';
import Mood from './pages/Mood';
import Habits from './pages/Habits';
import Journal from './pages/Journal';
import Nutrition from './pages/Nutrition';
import Sleep from './pages/Sleep';
import Movement from './pages/Movement';
import Nature from './pages/Nature';
import Garden from './pages/Garden';
import Health from './pages/Health';
import Commons from './pages/Commons';
import Learning from './pages/Learning';
import Programmes from './pages/Programmes';
import Progress from './pages/Progress';
import Review from './pages/Review';
import Settings from './pages/Settings';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/mood" element={<Mood />} />
        <Route path="/habits" element={<Habits />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="/nutrition" element={<Nutrition />} />
        <Route path="/sleep" element={<Sleep />} />
        <Route path="/movement" element={<Movement />} />
        <Route path="/nature" element={<Nature />} />
        <Route path="/garden" element={<Garden />} />
        <Route path="/health" element={<Health />} />
        <Route path="/commons" element={<Commons />} />
        <Route path="/learning" element={<Learning />} />
        <Route path="/programmes" element={<Programmes />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/review" element={<Review />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
