import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import BlogDetails from '../pages/BlogDetails';
import Author from '../pages/Author';
import AllAuthor from '../pages/AllAuthor';
import NotFound from '../pages/NotFound';
import Wrapper from '../components/Layout/Wrapper';

const AppRoutes = () => (
  <BrowserRouter>
    <Wrapper>
      <Routes>
        <Route path="/" element={<Home />} />

       
        <Route path="/author" element={<AllAuthor />} />
        <Route path="/author/:authorId" element={<Author />} />
        <Route path="/author/:authorId/blog/:blogId" element={<BlogDetails />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Wrapper>
  </BrowserRouter>
);

export default AppRoutes;
