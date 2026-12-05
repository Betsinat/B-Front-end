import { Route, Routes } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { Home } from './pages/Home';
import { Learn } from './pages/Learn';
import { LessonReader } from './pages/LessonReader';
import { Scenarios } from './pages/Scenarios';
import { ScenarioResult } from './pages/ScenarioResult';
import { MythVsFact } from './pages/MythVsFact';
import { Ask } from './pages/Ask';
import { CheckIn } from './pages/CheckIn';
import { CheckInResult } from './pages/CheckInResult';
import { GetHelp } from './pages/GetHelp';
import { HelpAFriend } from './pages/HelpAFriend';
import { Settings } from './pages/Settings';
import { NotFound } from './pages/NotFound';
import { Community } from './pages/Community';
export function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Home />} />
        <Route path="learn" element={<Learn />} />
        <Route path="learn/:topicId" element={<LessonReader />} />
        <Route path="community" element={<Community />} />
        <Route path="myths" element={<MythVsFact />} />
        <Route path="scenarios" element={<Scenarios />} />
        <Route path="scenarios/result" element={<ScenarioResult />} />
        <Route path="ask" element={<Ask />} />
        <Route path="check-in" element={<CheckIn />} />
        <Route path="check-in/result" element={<CheckInResult />} />
        <Route path="get-help" element={<GetHelp />} />
        <Route path="help-a-friend" element={<HelpAFriend />} />
        <Route path="settings" element={<Settings />} />
        <Route path="*" element={<NotFound />} />
        
      </Route>
    </Routes>
  );
}
