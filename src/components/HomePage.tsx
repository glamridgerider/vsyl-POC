import CalendarView from '@/components/views/CalendarView';
import ListView from '@/components/views/ListView';
import { usePost } from '@/contexts/PostContext';

const HomePage = () => {
  const { view } = usePost();

  return (
    <>
      {view === 'calendar' ? (
        <CalendarView />
      ) : (
        <ListView />
      )}
    </>
  );
};

export default HomePage;
