import React, { Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Loader from "../components/ui/Loader/Loader";

const Home = React.lazy(() => import("../pages/Home/Home"));
const WordDetails = React.lazy(() => import("../pages/WordDetails/WordDetails"));
const QuizPage = React.lazy(() => import("../pages/QuizPage/QuizPage"));
const GrammarPage = React.lazy(() => import("../pages/GrammarPage/GrammarPage"));
const GamesPage = React.lazy(() => import("../pages/GamesPage/GamesPage"));
const TranslationPage = React.lazy(() => import("../pages/TranslationPage/TranslationPage"));
const DailyWordPage = React.lazy(() => import("../pages/DailyWordPage/DailyWordPage"));
const NotFound = React.lazy(() => import("../pages/NotFound/NotFound"));

function AppRoutes() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/word/:word" element={<WordDetails />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/grammar" element={<GrammarPage />} />
          <Route path="/games" element={<GamesPage />} />
          <Route path="/translate" element={<TranslationPage />} />
          <Route path="/daily-word" element={<DailyWordPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default AppRoutes;