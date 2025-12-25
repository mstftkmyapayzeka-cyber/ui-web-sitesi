import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { DataProvider } from './context/DataContext';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { ArticlesPage } from './pages/ArticlesPage';
import { NewsPage } from './pages/NewsPage';
import { AnalysisPage } from './pages/AnalysisPage';
import { AnalysisDetail } from './pages/AnalysisDetail';
import { LearningPage } from './pages/LearningPage';
import { LearningDetail } from './pages/LearningDetail';
import { PodcastsPage } from './pages/PodcastsPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { AboutPage } from './pages/AboutPage';
import { ArticleDetail } from './pages/ArticleDetail';
import { SearchResultsPage } from './pages/SearchResultsPage';
import { AdminLayout } from './components/admin/AdminLayout';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { ArticlesAdmin } from './pages/admin/ArticlesAdmin';
import { NewsAdmin } from './pages/admin/NewsAdmin';
import { AnalysisAdmin } from './pages/admin/AnalysisAdmin';
import { LearningAdmin } from './pages/admin/LearningAdmin';
import { PodcastsAdmin } from './pages/admin/PodcastsAdmin';
import { ResourcesAdmin } from './pages/admin/ResourcesAdmin';
import { ConceptsAdmin } from './pages/admin/ConceptsAdmin';

function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="ui-theme">
      <DataProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="articles" element={<ArticlesPage />} />
              <Route path="articles/:id" element={<ArticleDetail />} />
              <Route path="news" element={<NewsPage />} />
              <Route path="analysis" element={<AnalysisPage />} />
              <Route path="analysis/:id" element={<AnalysisDetail />} />
              <Route path="learning" element={<LearningPage />} />
              <Route path="learning/:id" element={<LearningDetail />} />
              <Route path="podcasts" element={<PodcastsPage />} />
              <Route path="resources" element={<ResourcesPage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="search" element={<SearchResultsPage />} />
            </Route>

            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="articles" element={<ArticlesAdmin />} />
              <Route path="news" element={<NewsAdmin />} />
              <Route path="analysis" element={<AnalysisAdmin />} />
              <Route path="learning" element={<LearningAdmin />} />
              <Route path="podcasts" element={<PodcastsAdmin />} />
              <Route path="resources" element={<ResourcesAdmin />} />
              <Route path="concepts" element={<ConceptsAdmin />} />
            </Route>
          </Routes>
        </Router>
      </DataProvider>
    </ThemeProvider>
  );
}

export default App;
