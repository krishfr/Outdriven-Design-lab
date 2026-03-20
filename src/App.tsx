import { ArrowUpRight, ArrowRight, Mail, ArrowUp } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from './assets/logo.jpeg';
import Preloader from './components/Preloader';
// Professional Brutalist Service Data
const servicesData = [
  {
    id: 'brand',
    title: 'BRAND IDENTITY',
    description: 'Defining the core geometry of your market presence. We build scalable visual frameworks that ensure your brand remains a fixed constant in a fluid economy. No fluff. Just logic.',
    image: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=compress&cs=tinysrgb&w=1200'
  },
  {
    id: 'marketing',
    title: 'MARKETING',
    description: 'Converting noise into data-driven dominance. Our marketing infrastructure identifies high-frequency growth channels and deploys high-fidelity content to capture market share.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=compress&cs=tinysrgb&w=1600'
  },
  {
    id: 'it-solutions',
    title: 'IT SOLUTIONS',
    description: 'Websites engineered on the Swiss Grid for maximum output. We eliminate the unnecessary to deliver raw speed, clear hierarchy, and digital landmarks that never break.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=compress&cs=tinysrgb&w=1200'
  },
  {
    id: 'app-design',
    title: 'APP DESIGN',
    description: 'Mobile interfaces stripped to their functional essence. We build reactive tools that prioritize user utility and structural speed. Built for the 2026 mobile standard.',
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=compress&cs=tinysrgb&w=1200'
  }
];

function App() {
  // 1. Unified Service State
 // Change this line:
 const [isLoading, setIsLoading] = useState(true);
const [activeService, setActiveService] = useState(null);
  const [isWiping, setIsWiping] = useState(false);
  
  // 2. Interactive States
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  
  const cursorRef = useRef(null);

  // THE MASTER "OBYS" WIPE TRIGGER
  // Better: Encapsulated logic ensures the screen is 100% black before swap
  const triggerWipe = (service) => {
    if (service.id === activeService?.id || isWiping) return;
    
    setIsWiping(true);
    
    // Phase 1: Screen is covered (500ms is the peak of the curtain slide)
    setTimeout(() => {
      setActiveService(service);
      // Optional: scroll to the reveal section while screen is black
      const element = document.getElementById('service-reveal');
      element?.scrollIntoView({ behavior: 'auto' }); 
    }, 500);
    
    // Phase 2: Reset curtains after total animation time (1200ms)
    setTimeout(() => {
      setIsWiping(false);
    }, 1200);
  };

  // Optimized Mouse Move (using transform for better performance)
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (cursorRef.current) {
        // Use requestAnimationFrame for a "heavy" liquid feel
        requestAnimationFrame(() => {
          cursorRef.current.style.left = `${e.clientX}px`;
          cursorRef.current.style.top = `${e.clientY}px`;
        });
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  // 1. FIND YOUR OLD scrollToSection AND REPLACE IT WITH THIS:
  const navigateWithWipe = (id) => {
  console.log("Attempting to navigate to:", id); // Check your console!
  const element = document.getElementById(id);
  
  if (!element) {
    console.error("Target section not found for ID:", id);
    return;
  }

  setIsWiping(true);

  setTimeout(() => {
    // Force the window to scroll to the element's position
    const offset = element.offsetTop;
    window.scrollTo({
      top: offset,
      behavior: 'auto' // Use auto to make it instant behind the curtain
    });
  }, 500);

  setTimeout(() => {
    setIsWiping(false);
  }, 1200);
};
  return (
    
    <div className="min-h-screen bg-[#0A0A0A] text-white relative overflow-x-hidden cursor-none">
      <Preloader />
      {/* PASTE STEP 3 HERE (The Blanket Overlay) */}
   {/* THE FIX: Add pointer-events-none to the container */}
<div className="fixed inset-0 z-[1000] flex pointer-events-none"> 
  {[0, 1, 2, 3].map((i) => (
    <motion.div
      key={i}
      initial={{ scaleY: 0 }}
      animate={{ scaleY: isWiping ? 1 : 0 }}
      transition={{ 
        duration: 0.5, 
        delay: i * 0.1, 
        ease: [0.19, 1, 0.22, 1] 
      }}
      style={{ originY: isWiping ? 0 : 1 }}
      /* THE FIX: Only the actual black bars get pointer-events-auto */
      className={`w-1/4 h-full bg-[#0A0A0A] border-r border-white/5 ${isWiping ? 'pointer-events-auto' : 'pointer-events-none'}`}
    />
  ))}
</div>

      {/* 1. CUSTOM CURSOR - Highest Z-Index */}
      <div
        ref={cursorRef}
        className={`fixed w-3 h-3 pointer-events-none z-[9999] transition-transform duration-75 rounded-full ${
          isHoveringInteractive ? 'bg-[#FF4D3D] scale-150' : 'bg-[#FF4D3D]/60'
        }`}
        style={{ transform: 'translate(-50%, -50%)' }}
      />

      {/* 2. OBYS GRID WIPE OVERLAY - Mid Z-Index */}
      <div className="fixed inset-0 z-[100] flex pointer-events-none">
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: isWiping ? 1 : 0 }}
            transition={{ 
              duration: 0.5, 
              delay: i * 0.1, 
              ease: [0.19, 1, 0.22, 1] 
            }}
            style={{ originY: isWiping ? 0 : 1 }}
            className="w-1/4 h-full bg-[#0A0A0A] border-r border-white/5 pointer-events-auto"
          />
        ))}
      </div>

      {/* 3. STATIC GRID LINES - Background Layer */}
      <div className="fixed inset-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 pointer-events-none z-40">
        <div className="border-r border-white/10"></div>
        <div className="hidden md:block border-r border-white/10"></div>
        <div className="hidden lg:block border-r border-white/10"></div>
        <div className="border-r border-white/10"></div>
      </div>

      {/* 4. NAVIGATION */}
     <nav className="fixed top-0 left-[50%] -translate-x-1/2 z-[1100] p-10 flex flex-row items-center gap-12 text-sm tracking-[0.2em] font-medium pointer-events-auto">
  {/* I added -translate-x-1/2 to properly center it and z-[1100] to put it on top */}
  {['projects', 'about', 'contact'].map((section) => (
    <button
      key={section}
      // IMPORTANT: This must match the function name above
      onClick={() => navigateWithWipe(section)} 
      onMouseEnter={() => setIsHoveringInteractive(true)}
      onMouseLeave={() => setIsHoveringInteractive(false)}
      className="hover:text-[#FF4D3D] transition-colors cursor-none uppercase whitespace-nowrap"
    >
      {section === 'about' ? 'ABOUT US' : section}
    </button>
  ))}
</nav>
      
       {/* <nav className="fixed top-0 left-[50%] z-50 p-10 flex flex-row items-center gap-12 text-sm tracking-[0.2em] font-medium">
        {['projects', 'about', 'contact'].map((section) => (
          <button
            key={section}
            onClick={() => scrollToSection(section)}
            onMouseEnter={() => setIsHoveringInteractive(true)}
            onMouseLeave={() => setIsHoveringInteractive(false)}
            className="hover:text-[#FF4D3D] transition-colors cursor-none uppercase whitespace-nowrap"
          >
            {section === 'about' ? 'ABOUT US' : section}
          </button>
        ))}
      </nav> */}

      {/* 5. HEADER */}
      <header className="relative h-[50vh] min-h-[400px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 items-center px-8 md:px-12 py-16">
        <div className="col-span-1 md:col-span-2 lg:col-span-3 flex items-center">
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold tracking-tight leading-[0.9] cursor-default animate-logo-pulse">
            OUTDRIVN©<br />DESIGN LAB
          </h1>
        </div>
       <div className="col-span-1 flex justify-end items-start pt-8 group">
  <img 
    src={logo} 
    alt="7G Brand Mark"
    /* Added animate-logo-color here */
    className="w-24 md:w-32 lg:w-40 h-auto transition-all duration-700 animate-logo-color hover:scale-110 cursor-none" 
    onMouseEnter={() => setIsHoveringInteractive(true)}
    onMouseLeave={() => setIsHoveringInteractive(false)}
  />
</div>
      </header>

      {/* 6. PROJECTS GRID */}
      <section id="projects" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-b border-white/10">
        {servicesData.map((s) => (
          <GridItem
            key={s.id}
            title={s.title}
            subtitle="EXPLORE ARCHITECTURE"
            image={s.image}
            onClick={() => triggerWipe(s)} // Integrated Wipe
            onHoverInteractive={() => setIsHoveringInteractive(true)}
            onHoverLeave={() => setIsHoveringInteractive(false)}
          />
        ))}
      </section>

    {/* 7. ABOUT & SEQUENTIAL SERVICE LIST */}
<section id="about" className="relative border-t border-white/10 overflow-hidden">
  
  {/* TOP PART: The Real-Time Manifesto */}
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 p-8 md:p-12 items-center min-h-[40vh]">
    <div className="col-span-2">
      <motion.h2 
  className="text-3xl md:text-5xl lg:text-6xl font-light leading-tight tracking-tighter"
>
  {"We engineer high-performance digital systems through raw visual logic. Our lab prioritizes structural honesty over decorative noise. This is the architecture of modern identity."
    .split(" ")
    .map((word, i) => (
      <motion.span
        key={i}
        className="inline-block mr-[0.2em]"
        initial={{ opacity: 0.2, y: 0 }}
        animate={{ 
          opacity: 1, 
          y: [0, -5, 0], // Subtle vertical bounce
          color: ["#ffffff", "#FF4D3D", "#ffffff"] // Color pulse
        }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          repeatType: "reverse",
          delay: i * 0.1, // This creates the "wave" effect through the paragraph
          ease: "easeInOut"
        }}
      >
        {word}
      </motion.span>
    ))}
</motion.h2>
    </div>
  </div>

  {/* BOTTOM PART: Your Services List (Kept exactly as it was) */}
  <div className="border-t border-white/10 mt-12">
    {servicesData.map((service, index) => (
      <div
        key={service.id}
        onClick={() => triggerWipe(service)}
        onMouseEnter={() => setIsHoveringInteractive(true)}
        onMouseLeave={() => setIsHoveringInteractive(false)}
        className="group border-b border-white/10 px-8 md:px-12 py-12 flex items-center justify-between cursor-none transition-all duration-500 hover:bg-white/[0.03]"
      >
        <h3 className={`text-5xl md:text-8xl font-bold tracking-tighter uppercase transition-colors duration-500 
          ${activeService?.id === service.id ? 'text-[#FF4D3D]' : `animate-seq-${index + 1}`}
        `}>
          {service.title}
        </h3>
        
        {/* The Arrow that slides in on hover/active */}
        <div className={`transition-all duration-700 ${activeService?.id === service.id ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10 group-hover:opacity-30'}`}>
          <ArrowRight className="w-16 h-16 text-[#FF4D3D]" strokeWidth={1} />
        </div>
      </div>
    ))}
  </div>
</section>

      {/* REVEAL SECTION */}
<section id="service-reveal" className="min-h-screen border-t border-white/10 bg-[#0A0A0A]">
  <div className="grid grid-cols-1 lg:grid-cols-4 min-h-[90vh]">
    <div className="col-span-1 lg:col-span-2 border-r border-white/10 p-10 flex flex-col justify-between">
      <AnimatePresence mode="wait">
        {/* This ONLY shows if activeService is NOT null */}
        {activeService ? (
          <motion.div
            key={activeService.id}
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-[#FF4D3D] font-mono text-sm tracking-[0.5em] mb-12 block">// DATA_MANIFESTO</span>
            <h3 className="text-5xl md:text-8xl font-bold mb-10 tracking-tighter uppercase leading-[0.85] animate-service-pulse">
              {activeService.title}
            </h3>
            <p className="text-xl leading-relaxed text-gray-400 max-w-md font-light border-l border-[#FF4D3D] pl-6">
              {activeService.description}
            </p>
          </motion.div>
        ) : (
          /* This shows when the page first loads */
          <div className="flex items-center h-full">
            <p className="text-white/10 text-xs tracking-[0.4em] uppercase">
              Select an architecture to initialize
            </p>
          </div>
        )}
      </AnimatePresence>
    </div>

    {/* RIGHT IMAGE - Only shows if activeService is NOT null */}
    <div className="col-span-1 border-r border-white/10 relative overflow-hidden flex items-center justify-center p-12 bg-[#0D0D0D]">
      <AnimatePresence mode="wait">
        {activeService && (
          <motion.img
            key={activeService.id}
            src={activeService.image}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full h-full object-cover grayscale"
          />
        )}
      </AnimatePresence>
    </div>
          <div className="col-span-1 p-10 flex flex-col justify-between items-end">
            <div className="text-[#FF4D3D] text-9xl font-bold">↗</div>
            <p className="text-[10px] uppercase tracking-[1em] text-white/10 rotate-90 origin-right pb-20 font-bold">OUTDRIVN© LAB / 2026</p>
          </div>
        </div>
      </section>

          {/* COLUMN 3: REVEALED IMAGE (CENTER-RIGHT) */}
          <div className="col-span-1 border-r border-white/10 relative overflow-hidden flex items-center justify-center p-12 bg-[#0D0D0D] border-b lg:border-b-0">
            <AnimatePresence mode="wait">
              {activeService && (
                <motion.div
                  key={activeService.id}
                  initial={{ clipPath: 'inset(100% 0 0 0)' }}
                  animate={{ clipPath: 'inset(0% 0 0 0)' }}
                  exit={{ clipPath: 'inset(0 0 100% 0)' }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full relative"
                >
                  <img 
                    src={activeService.image} 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" 
                    alt={activeService.title} 
                  />
                  <div className="absolute inset-0 border-[20px] border-black/20 pointer-events-none"></div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* COLUMN 4: SIDEBAR DECORATION */}
          <div className="col-span-1 p-10 flex flex-col justify-between items-end bg-[#0A0A0A]">
            <div className="text-[#FF4D3D] text-9xl font-bold leading-none select-none">↗</div>
            <div className="rotate-90 origin-right whitespace-nowrap mb-24">
              <p className="text-[10px] uppercase tracking-[0.8em] text-white/20 font-bold">
                OUTDRIVN© DESIGN LAB / 2026
              </p>
            </div>
          </div>
      

      {/* Contact Section */}
      <section id="contact" className="relative min-h-screen px-8 md:px-12 py-32 border-t border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
          <div className="lg:col-span-2">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight mb-8">
              Let's Work<br />Together
            </h2>
            <p className="text-white/60 max-w-md leading-relaxed">
              Ready to initialize your next project? Submit your data below. The lab is open for high-performance collaborations. Let's build the system.
            </p>
          </div>
          <div className="lg:col-span-2">
            <form onSubmit={handleFormSubmit} className="space-y-6">
              {['name', 'email'].map((field) => (
                <div key={field}>
                  <label className="block text-xs tracking-widest text-white/40 mb-3 uppercase">{field}</label>
                  <input
                    type={field === 'email' ? 'email' : 'text'}
                    name={field}
                    value={(formData as any)[field]}
                    onChange={handleFormChange}
                    onMouseEnter={() => setIsHoveringInteractive(true)}
                    onMouseLeave={() => setIsHoveringInteractive(false)}
                    className="w-full bg-transparent border-b border-white/20 pb-3 text-white focus:outline-none focus:border-[#FF4D3D] transition-colors cursor-none"
                    required
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs tracking-widest text-white/40 mb-3 uppercase">message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleFormChange}
                  onMouseEnter={() => setIsHoveringInteractive(true)}
                  onMouseLeave={() => setIsHoveringInteractive(false)}
                  className="w-full bg-transparent border-b border-white/20 pb-3 text-white focus:outline-none focus:border-[#FF4D3D] transition-colors resize-none cursor-none"
                  rows={4}
                  required
                />
              </div>
              <button
                type="submit"
                className="text-[#FF4D3D] font-bold tracking-widest text-sm inline-flex items-center gap-2 hover:gap-4 transition-all cursor-none"
                onMouseEnter={() => setIsHoveringInteractive(true)}
                onMouseLeave={() => setIsHoveringInteractive(false)}
              >
                SEND MESSAGE <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-8 md:px-12 py-16 border-t border-white/10 flex justify-between items-end">
        <div>
          <p className="text-white/40 text-xs tracking-widest mb-4 uppercase">Contact Info</p>
          <p className="text-sm tracking-widest uppercase">hello@outdrivn.com</p>
        </div>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-[#FF4D3D] hover:text-white transition-colors"
          onMouseEnter={() => setIsHoveringInteractive(true)}
          onMouseLeave={() => setIsHoveringInteractive(false)}
        >
          <ArrowUp className="w-8 h-8" />
        </button>
      </footer>
    </div>
      
  );
}

// Sub-Component: Grid Item
interface GridItemProps {
  title: string;
  subtitle: string;
  image: string;
  onClick?: () => void;
  onHoverInteractive?: () => void;
  onHoverLeave?: () => void;
}

function GridItem({ title, subtitle, image, onClick, onHoverInteractive, onHoverLeave }: GridItemProps) {
  return (
    <div 
      className="relative h-64 md:h-96 overflow-hidden group border-r border-b border-white/10 cursor-none"
      onMouseEnter={onHoverInteractive} 
      onMouseLeave={onHoverLeave}
      onClick={onClick}
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
        style={{ backgroundImage: `url(${image})` }} 
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-all duration-700" />
      
      {/* Content Labels */}
      <div className="relative h-full p-8 flex flex-col justify-between pointer-events-none">
        {/* THIS IS THE UPDATED LINE: Added transition and group-hover:text */}
        <div className="text-xs tracking-widest font-bold uppercase transition-colors duration-300 group-hover:text-[#FF4D3D]">
          {title}
        </div>
        
        <div className="text-[10px] opacity-60 uppercase tracking-widest">
          {subtitle}
        </div>
      </div>
    </div>
  );
}

export default App;