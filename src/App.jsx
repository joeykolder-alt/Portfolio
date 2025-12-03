// App.jsx - الملف الرئيسي للتطبيق
// هنا نجمع كل ال Components معاً
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
    return (
        <div className="App">
            {/* شريط التنقل */}
            <Navbar />

            {/* السكشن الترحيبي */}
            <Hero />

            {/* قسم نبذة عني */}
            <About />

            {/* قسم المهارات */}
            <Skills />

            {/* قسم المشاريع */}
            <Projects />

            {/* قسم التواصل */}
            <Contact />

            {/* الفوتر */}
            <Footer />
        </div>
    );
}

export default App;
