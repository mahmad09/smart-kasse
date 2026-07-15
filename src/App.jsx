import { RouterProvider } from 'react-router-dom';
import router from '@/routes/AppRoutes';
import PageSkeleton from './components/layout/PageSkeleton';
import { Suspense } from 'react';

function App() {
  return (
    <>
      <Suspense fallback={<PageSkeleton />}>
        <RouterProvider router={router} />
      </Suspense>
    </>
  );
}

export default App;
