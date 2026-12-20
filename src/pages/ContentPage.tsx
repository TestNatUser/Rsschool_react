import Content from '../components/Content';
import { Outlet, useLoaderData, useNavigation } from 'react-router';
import type { CharacterResponse } from '../types';

function ContentPage() {
  const data = useLoaderData<CharacterResponse>();
  const navigation = useNavigation();
  if (navigation.state === 'loading') {
    return <div className="loading">Loading...</div>;
  }
  return (
    <div className="content-layout">
      <Content data={data} />
      <Outlet />
    </div>
  );
}

export default ContentPage;
