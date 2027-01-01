import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";

import Home from "@/components/pages/Home/Home";
import Products from "@/components/pages/Products/Products";
import ProductDetail from "@/components/pages/ProductDetail/ProductDetail";
import TechnicalSupport from "@/components/pages/TechnicalSupport/TechnicalSupport";

import HowToQuote from "@/components/pages/Information/HowToQuote/HowToQuote";
import PurchasePolicy from "@/components/pages/Information/PurchasePolicy/PurchasePolicy";
import Coverage from "@/components/pages/Information/Coverage/Coverage";
import PaymentMethods from "@/components/pages/Information/PaymentMethods/PaymentMethods";

import Contact from "@/components/pages/Contact/Contact";

import SEOManager from "@/components/seo/SEOManager";

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>

      {/* SEO automático según la URL */}
      <SEOManager />

      <Header />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/productos"
          element={<Products />}
        />

        {/* Producto individual */}
        <Route
          path="/productos/:id"
          element={<ProductDetail />}
        />

        <Route
          path="/soporte-tecnico"
          element={<TechnicalSupport />}
        />

        <Route
          path="/como-cotizar"
          element={<HowToQuote />}
        />

        <Route
          path="/politica-compra"
          element={<PurchasePolicy />}
        />

        <Route
          path="/cobertura"
          element={<Coverage />}
        />

        <Route
          path="/medios-pago"
          element={<PaymentMethods />}
        />

        <Route
          path="/contacto"
          element={<Contact />}
        />

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;