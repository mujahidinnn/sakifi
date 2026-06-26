import { Navigate } from "react-router-dom";
import { KnowledgeLayout } from "./components/layout/KnowledgeLayout";
import Home from "./pages/Home";
import ArticlesHub from "./pages/ArticlesHub";
import ArticleDetail from "./pages/ArticleDetail";
import TransactionGuide from "./pages/TransactionGuide";
import Calculators from "./pages/Calculators";
import ContractGenerator from "./pages/ContractGenerator";
import NotFound from "./pages/NotFound";

export const routers = [
  {
    path: "/",
    element: <KnowledgeLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "articles", element: <ArticlesHub /> },
      { path: "articles/:slug", element: <ArticleDetail /> },
      { path: "transactions", element: <TransactionGuide /> },
      { path: "calculators", element: <Calculators /> },
      { path: "contracts", element: <ContractGenerator /> },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

declare global {
  interface Window {
    __routers__: typeof routers;
  }
}

window.__routers__ = routers;
