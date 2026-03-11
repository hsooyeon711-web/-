import { createBrowserRouter } from 'react-router';
import HomePage from './components/HomePage';
import ResultPage from './components/ResultPage';
import LibraryPage from './components/LibraryPage';
import CommunityListPage from './components/CommunityListPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/result',
    element: <ResultPage />,
  },
  {
    path: '/library',
    element: <LibraryPage />,
  },
  {
    path: '/community',
    element: <CommunityListPage />,
  },
]);