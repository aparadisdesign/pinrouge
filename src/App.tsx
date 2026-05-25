import { Routes, Route, Outlet } from 'react-router-dom';
import Nav from './components/Nav.tsx';
import Footer from './components/Footer.tsx';
import Home from './pages/Home.tsx';
import Collection from './pages/Collection.tsx';
import PieceDetail from './pages/PieceDetail.tsx';
import About from './pages/About.tsx';
import Contact from './pages/Contact.tsx';
import NotFound from './pages/NotFound.tsx';
import './App.css';

function Layout() {
  return (
    <div className="layout">
      <Nav />
      <main className="main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="collection" element={<Collection />} />
        <Route path="collection/:slug" element={<PieceDetail />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
