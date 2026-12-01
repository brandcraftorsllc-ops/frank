import { Outlet } from 'react-router-dom';
import { ShopProvider } from '../context/ShopContext.jsx';
import RootLine from '../components/RootLine.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import MobileShopBar from '../components/MobileShopBar.jsx';
import CartDrawer from '../overlays/CartDrawer.jsx';
import QuickView from '../overlays/QuickView.jsx';
import ArtistDrawer from '../overlays/ArtistDrawer.jsx';
import SearchOverlay from '../overlays/SearchOverlay.jsx';
import SavedDrawer from '../overlays/SavedDrawer.jsx';

/** Shared chrome: header, footer, floating mobile bar and the shop overlays. */
export default function SiteLayout() {
  return (
    <ShopProvider>
      <div className="relative min-h-screen bg-[#0E0B0A] text-[#F4EDE1]">
        <RootLine />
        <Header />
        <main className="relative">
          <Outlet />
        </main>
        <Footer />
        <div className="h-16 lg:hidden" />
        <CartDrawer />
        <QuickView />
        <ArtistDrawer />
        <SearchOverlay />
        <SavedDrawer />
        <MobileShopBar />
      </div>
    </ShopProvider>
  );
}
