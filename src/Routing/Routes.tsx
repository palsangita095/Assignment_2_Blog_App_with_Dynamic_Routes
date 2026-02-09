
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import Blog from '../pages/Blog';
import Author from '../pages/Author';
import NotFound from '../pages/NotFound';
import Wrapper from '../components/Layout/Wrapper';
import AllAuthor from '../pages/AllAuthor';

const AppRoutes = () => (
  <BrowserRouter>
    <Wrapper>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog/:id" element={<Blog />} />
       <Route path="/author" element={<AllAuthor />} />
       <Route path="/author/:authorId" element={<Author />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Wrapper>
  </BrowserRouter>
);

export default AppRoutes;

