import { useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import LearnIndex from './pages/LearnIndex';
import ChapterPage from './pages/ChapterPage';
import LessonPage from './pages/Lesson';
import FormulasPage from './pages/Formulas';
import Practice from './pages/Practice';
import ExamPage from './pages/Exam';
import ToolsPage from './pages/Tools';
import FemDemo from './pages/FemDemo';
import CodeLab from './pages/CodeLab';
import StudyRoom from './pages/StudyRoom';
import SearchPage from './pages/Search';
import VideoLibrary from './pages/VideoLibrary';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/hoc" element={<LearnIndex />} />
          <Route path="/hoc/:chapterId" element={<ChapterPage />} />
          <Route path="/hoc/:chapterId/:lessonId" element={<LessonPage />} />
          <Route path="/cong-thuc" element={<FormulasPage />} />
          <Route path="/luyen-tap" element={<Practice />} />
          <Route path="/thi" element={<ExamPage />} />
          <Route path="/cong-cu" element={<ToolsPage />} />
          <Route path="/fem" element={<FemDemo />} />
          <Route path="/code" element={<CodeLab />} />
          <Route path="/phien-dam" element={<StudyRoom />} />
          <Route path="/tim-kiem" element={<SearchPage />} />
          <Route path="/video-thuvien" element={<VideoLibrary />} />
          <Route path="*" element={<div className="page"><PageHeaderFallback /></div>} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}

function PageHeaderFallback() {
  return (
    <>
      <h1 className="page-title">Trang không tìm thấy</h1>
      <p>Quay lại trang chủ để tiếp tục học.</p>
      <a className="btn btn-primary" href="#/">Trang chủ</a>
    </>
  );
}