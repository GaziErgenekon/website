import { Navigate, Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";
import MainLayout from "./layouts/MainLayout";
import Loading from "./components/ui/Loading";

const Home = lazy(() => import("./pages/Home"));
const Hakkimizda = lazy(() => import("./pages/Hakkimizda"));
const Faaliyetler = lazy(() => import("./pages/Faaliyetler"));
const FaaliyetDetay = lazy(() => import("./pages/FaaliyetDetay"));
const Ekibimiz = lazy(() => import("./pages/Ekibimiz"));
const IzBirakanlar = lazy(() => import("./pages/IzBirakanlar"));
const Galeri = lazy(() => import("./pages/Galeri"));
const Iletisim = lazy(() => import("./pages/Iletisim"));
const BizeKatil = lazy(() => import("./pages/BizeKatil"));
const Error = lazy(() => import("./pages/Error"));

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/hakkimizda" element={<Hakkimizda />} />
          <Route path="/faaliyetler" element={<Faaliyetler />} />
          <Route path="/faaliyetler/:slug" element={<FaaliyetDetay />} />
          <Route path="/ekibimiz" element={<Ekibimiz />} />
          <Route path="/iz-birakanlar" element={<IzBirakanlar />} />
          <Route path="/galeri" element={<Galeri />} />
          <Route path="/iletisim" element={<Iletisim />} />
          <Route path="/bize-katil" element={<BizeKatil />} />
          <Route
            path="/idef"
            element={<Navigate to="/faaliyetler/idef-25" replace />}
          />
          <Route
            path="/5g-konumlandirma"
            element={<Navigate to="/faaliyetler/5g-konumlandirma" replace />}
          />
          <Route path="/*" element={<Error />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
