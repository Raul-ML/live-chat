import { Header } from "../components/header";
import { AppRoutes } from "../routes/AppRoutes";

export const Layout = () => {
  return (
    <div className="layout">
      <Header />
      <AppRoutes></AppRoutes>
    </div>
  );
};

