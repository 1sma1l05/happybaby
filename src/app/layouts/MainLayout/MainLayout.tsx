import { Outlet } from 'react-router-dom';
import { Footer, Header } from '@/widgets';

export const MainLayout = () => {
  return (
    <div>
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
};
