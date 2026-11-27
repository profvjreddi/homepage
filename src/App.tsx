import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";

// Every page except Home loads on demand, so the chart and word-cloud libraries
// (d3, d3-cloud) used by Research and Publications stay off the home page.
const Research = lazy(() => import("./pages/Research"));
const Publications = lazy(() => import("./pages/Publications"));
const Teaching = lazy(() => import("./pages/Teaching"));
const ProfilePage = lazy(() => import("./pages/Profile"));
const Contact = lazy(() => import("./pages/Contact"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const EthSabbatical = lazy(() => import("./pages/EthSabbatical"));
const Join = lazy(() => import("./pages/Join"));
const NotFound = lazy(() => import("./pages/NotFound"));

function App() {
  return (
    <BrowserRouter basename="/">
      <Layout>
        <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
        <Routes>
          {/* Define all routes here */}
          <Route path="/" element={<Home />} />
          <Route path="/research" element={<Research />} />
          <Route path="/publications" element={<Publications />} />
          <Route path="/teaching" element={<Teaching />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/contact" element={<Contact />} />

          <Route path="/join" element={<Join />} />
          <Route path="/undergraduate-research" element={<Navigate to="/join" replace />} />

          {/* Short, shareable paths for the ETH Zurich sabbatical page */}
          <Route path="/eth" element={<EthSabbatical />} />
          <Route path="/sabbatical" element={<EthSabbatical />} />

          {/* IMPORTANT: DO NOT place any routes below this. */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
  );
}

export default App;