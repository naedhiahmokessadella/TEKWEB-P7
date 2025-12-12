import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PilarRE from './components/PilarRE';
import JadwalProgram from './components/JadwalProgram';
import CardGallery from './components/CardGallery';
import UlasanTesti from './components/UlasanTesti';
import Footer from './components/Footer';
function App() {

 return (
  <div>
   <Navbar/>
   <Hero/>
   <PilarRE/>
   <JadwalProgram/>
   <CardGallery/>
   <UlasanTesti/>
   <Footer/>
  </div>
 )
}

export default App