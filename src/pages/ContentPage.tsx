import Content from '../components/Content';
import { Outlet } from 'react-router';

function ContentPage() {
  return (
    <>
      <Content />
      <Outlet />
    </>
  );
}

export default ContentPage;
