import { BrowserRouter as Router } from 'react-router-dom';
import { PostProvider } from '@/contexts/PostContext';
import Layout from '@/components/layout/Layout';
import HomePage from '@/components/HomePage';

function App() {
  return (
    <Router>
      <PostProvider>
        <Layout>
          <HomePage />
        </Layout>
      </PostProvider>
    </Router>
  );
}

export default App;