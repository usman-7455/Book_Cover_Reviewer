import { createBrowserRouter } from 'react-router-dom';
import Home from './Pages/Home/Home';
import Results from './Pages/Results/Results';
import Guidance from './Pages/Guidance/Guidance';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/results',
    element: <Results />,
  },
  {
    path: '/guidance',
    element: <Guidance />,
  },
]);

export default router; 