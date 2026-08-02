import { Outlet } from 'react-router-dom';
import Ticker from './Ticker';
import Navbar from './Navbar';
import Footer from './Footer';
import DotMatrix from './DotMatrix';
import CricketBallTransition from './CricketBallTransition';

export default function Layout() {
  return (
    <>
      <DotMatrix />
      <Ticker />
      <Navbar />
      <CricketBallTransition />
      
      {/* Background Shader Layer */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/60 to-background"></div>
      </div>
      
      <div id="spa-stage">
        <Outlet />
      </div>
      
      <Footer />
    </>
  );
}
