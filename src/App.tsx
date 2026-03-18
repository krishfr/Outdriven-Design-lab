import { ArrowUpRight, ArrowRight, Mail, ArrowUp } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

function App() {
  const [hoveredService, setHoveredService] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white relative overflow-x-hidden cursor-none">
      <div
        ref={cursorRef}
        className={`fixed w-3 h-3 pointer-events-none z-[9999] transition-transform duration-75 rounded-full ${
          isHoveringInteractive ? 'bg-[#FF4D3D] scale-150' : 'bg-[#FF4D3D]/60'
        }`}
        style={{
          transform: 'translate(-50%, -50%)',
        }}
      />

      <div className="fixed inset-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 pointer-events-none z-40">
        <div className="border-r border-white/10"></div>
        <div className="hidden md:block border-r border-white/10"></div>
        <div className="hidden lg:block border-r border-white/10"></div>
        <div className="border-r border-white/10"></div>
        <div className="border-r border-white/10"></div>
        <div className="border-r border-white/10"></div>
        <div className=""></div>
      </div>

      <nav className="fixed bottom-0 right-0 z-50 p-8 flex flex-col items-end gap-3 text-sm tracking-wider">
        <button
          onClick={() => scrollToSection('projects')}
          onMouseEnter={() => setIsHoveringInteractive(true)}
          onMouseLeave={() => setIsHoveringInteractive(false)}
          className="hover:text-[#FF4D3D] transition-colors cursor-none"
        >
          PROJECTS
        </button>
        <button
          onClick={() => scrollToSection('about')}
          onMouseEnter={() => setIsHoveringInteractive(true)}
          onMouseLeave={() => setIsHoveringInteractive(false)}
          className="hover:text-[#FF4D3D] transition-colors cursor-none"
        >
          ABOUT US
        </button>
        <button
          onClick={() => scrollToSection('contact')}
          onMouseEnter={() => setIsHoveringInteractive(true)}
          onMouseLeave={() => setIsHoveringInteractive(false)}
          className="hover:text-[#FF4D3D] transition-colors cursor-none"
        >
          CONTACT
        </button>
      </nav>

      <header className="relative h-[50vh] min-h-[400px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 items-center px-8 md:px-12 py-16">
        <div className="col-span-1 md:col-span-2 lg:col-span-3 flex items-center">
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold tracking-tight leading-[0.9]">
            OUTDRIVN©<br />DESIGN LAB
          </h1>
        </div>
        <div className="col-span-1 flex justify-end items-start pt-8">
          <ArrowUpRight className="w-24 md:w-32 lg:w-40 h-24 md:h-32 lg:h-40 text-[#FF4D3D]" strokeWidth={1.5} />
        </div>
      </header>

      <section id="projects" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        <GridItem
          title="BRAND IDENTITY"
          subtitle="LOREM IPSUM DOLOR"
          image="https://images.pexels.com/photos/2774570/pexels-photo-2774570.jpeg?auto=compress&cs=tinysrgb&w=800"
          onHoverInteractive={() => setIsHoveringInteractive(true)}
          onHoverLeave={() => setIsHoveringInteractive(false)}
        />
        <GridItem
          title="MARKETING"
          subtitle="LOREM IPSUM DOLOR LOREM"
          image="https://imgs.search.brave.com/OkQf8_CWkCasuzjFYR_ODW-RRBXHuRGO2uju2H8p82c/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/ZnJlZS1waG90by9t/YXJrZXRpbmctYWR2/ZXJ0aXNpbmctY29t/bWVyY2lhbC1zdHJh/dGVneS1jb25jZXB0/XzUzODc2LTEzNzMz/LmpwZz9zZW10PWFp/c19oeWJyaWQmdz03/NDAmcT04MA"
          onHoverInteractive={() => setIsHoveringInteractive(true)}
          onHoverLeave={() => setIsHoveringInteractive(false)}
        />
        <GridItem
          title="IT SOLUTIONS"
          subtitle="LOREM IPSUM DOLOR LOREM IPSUM"
          image="https://images.pexels.com/photos/1002272/pexels-photo-1002272.jpeg?auto=compress&cs=tinysrgb&w=800"
          onHoverInteractive={() => setIsHoveringInteractive(true)}
          onHoverLeave={() => setIsHoveringInteractive(false)}
        />
        <GridItem
          title="App Design"
          subtitle="LOREM IPSUM SIT"
          image="https://images.pexels.com/photos/1106476/pexels-photo-1106476.jpeg?auto=compress&cs=tinysrgb&w=800"
          onHoverInteractive={() => setIsHoveringInteractive(true)}
          onHoverLeave={() => setIsHoveringInteractive(false)}
        />
      </section>

      <section id="about" className="relative py-16 px-8 md:px-12 border-t border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-start lg:items-center">
          <div className="col-span-1 md:col-span-2 lg:col-span-2 order-2 md:order-1">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-light leading-tight">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </h2>
          </div>
          <div className="col-span-1 md:col-span-2 lg:col-span-2 order-1 md:order-2 lg:flex lg:justify-end">
            <div className="text-[#FF4D3D] text-xs space-y-1 tracking-wide">
              <p>LOREM IPSUM</p>
              <p>DOLOR</p>
              <p>CONSECTETUR</p>
              <p>LOREM IPSUM</p>
              <p>LOS LOREM</p>
              <p>IPSUM DOLOR</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-16">
        <div className="px-8 md:px-12 mb-8">
          <h3 className="text-sm text-white/40 tracking-widest">Services</h3>
        </div>

        <div className="border-t border-white/10">
          <ServiceItem
            text="BRAND IDENTITY"
            isHighlighted
            showArrow
            isHovered={hoveredService === 'brand'}
            onHover={() => {
              setHoveredService('brand');
              setIsHoveringInteractive(true);
            }}
            onLeave={() => {
              setHoveredService(null);
              setIsHoveringInteractive(false);
            }}
          />
          <ServiceItem
            text="MARKETING"
            isHovered={hoveredService === 'marketing'}
            onHover={() => {
              setHoveredService('marketing');
              setIsHoveringInteractive(true);
            }}
            onLeave={() => {
              setHoveredService(null);
              setIsHoveringInteractive(false);
            }}
          />
          <ServiceItem
            text="WEBSITE DESIGN"
            isHovered={hoveredService === 'website'}
            onHover={() => {
              setHoveredService('website');
              setIsHoveringInteractive(true);
            }}
            onLeave={() => {
              setHoveredService(null);
              setIsHoveringInteractive(false);
            }}
          />
          <ServiceItem
            text="APP DESIGN"
            isHovered={hoveredService === 'app'}
            onHover={() => {
              setHoveredService('app');
              setIsHoveringInteractive(true);
            }}
            onLeave={() => {
              setHoveredService(null);
              setIsHoveringInteractive(false);
            }}
          />
        </div>
      </section>

      <section className="relative py-32 px-8 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center mt-16 border-t border-white/10">
        <div className="col-span-1 order-1">
          <div className="text-[#FF4D3D] text-xs space-y-1 tracking-wide mb-8">
            <p>LOREM IPSUM</p>
            <p>DOLOR</p>
            <p>CONSECTETUR</p>
            <p>IPSUM DOLOR</p>
            <p>LOS LOREM</p>
            <p>IPSUM DOLOR</p>
          </div>
        </div>
        <div className="col-span-1 order-2">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight">
            Ut enim ad minim veniam, quis nostrud exercitation <span className="italic">ullamco laboris nisi ut aliquip.</span>
          </h2>
        </div>
      </section>

      <section id="contact" className="relative min-h-screen px-8 md:px-12 py-32 border-t border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
          <div className="lg:col-span-2">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight mb-8">
              Let's Work<br />Together
            </h2>
            <p className="text-white/60 max-w-md leading-relaxed">
              Have a project in mind? Get in touch and let's create something extraordinary. We're here to turn your vision into reality.
            </p>
          </div>
          <div className="lg:col-span-2 flex flex-col gap-8">
            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div>
                <label className="block text-xs tracking-widest text-white/40 mb-3">NAME</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleFormChange}
                  onMouseEnter={() => setIsHoveringInteractive(true)}
                  onMouseLeave={() => setIsHoveringInteractive(false)}
                  placeholder="Your name"
                  className="w-full bg-transparent border-b border-white/20 pb-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#FF4D3D] transition-colors cursor-none"
                  required
                />
              </div>
              <div>
                <label className="block text-xs tracking-widest text-white/40 mb-3">EMAIL</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleFormChange}
                  onMouseEnter={() => setIsHoveringInteractive(true)}
                  onMouseLeave={() => setIsHoveringInteractive(false)}
                  placeholder="your@email.com"
                  className="w-full bg-transparent border-b border-white/20 pb-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#FF4D3D] transition-colors cursor-none"
                  required
                />
              </div>
              <div>
                <label className="block text-xs tracking-widest text-white/40 mb-3">MESSAGE</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleFormChange}
                  onMouseEnter={() => setIsHoveringInteractive(true)}
                  onMouseLeave={() => setIsHoveringInteractive(false)}
                  placeholder="Tell us about your project"
                  rows={4}
                  className="w-full bg-transparent border-b border-white/20 pb-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#FF4D3D] transition-colors resize-none cursor-none"
                  required
                />
              </div>
              <div className="pt-4">
                <button
                  type="submit"
                  onMouseEnter={() => setIsHoveringInteractive(true)}
                  onMouseLeave={() => setIsHoveringInteractive(false)}
                  className="text-[#FF4D3D] font-bold tracking-widest text-sm hover:gap-3 inline-flex items-center gap-2 transition-all cursor-none"
                >
                  SEND MESSAGE
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" strokeWidth={1.5} />
                </button>
              </div>
            </form>

            {submitted && (
              <div className="fixed bottom-8 right-8 bg-[#FF4D3D] text-black px-6 py-4 rounded animate-fade-in">
                <div className="flex items-center gap-2">
                  <Mail className="w-5 h-5" />
                  <span className="font-bold">Message Sent!</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-32 border-t border-white/10 pt-16 flex justify-between items-end">
          <div>
            <p className="text-white/40 text-xs tracking-widest mb-4">CONTACT INFO</p>
            <div className="space-y-2 text-sm">
              <p>hello@outdrivn.com</p>
              <p>+1 (555) 123-4567</p>
            </div>
          </div>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            onMouseEnter={() => setIsHoveringInteractive(true)}
            onMouseLeave={() => setIsHoveringInteractive(false)}
            className="text-[#FF4D3D] hover:text-white transition-colors cursor-none"
          >
            <ArrowUp className="w-6 h-6" strokeWidth={1.5} />
          </button>
        </div>
      </section>
    </div>
  );
}

interface GridItemProps {
  title: string;
  subtitle: string;
  image: string;
  onHoverInteractive?: () => void;
  onHoverLeave?: () => void;
}

function GridItem({ title, subtitle, image, onHoverInteractive, onHoverLeave }: GridItemProps) {
  return (
    <div
      className="relative h-64 md:h-80 lg:h-96 overflow-hidden group border-t border-white/10 cursor-none"
      onMouseEnter={onHoverInteractive}
      onMouseLeave={onHoverLeave}
    >
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-700 grayscale group-hover:grayscale-0 group-hover:scale-105"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-700" />
      <div className="relative h-full p-6 flex flex-col justify-between">
        <div className="text-xs tracking-widest opacity-70">
          <div>{title}</div>
        </div>
        <div className="text-[10px] text-white/60 tracking-wide">
          {subtitle}
        </div>
      </div>
    </div>
  );
}

interface ServiceItemProps {
  text: string;
  isHighlighted?: boolean;
  showArrow?: boolean;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
}

function ServiceItem({ text, isHighlighted, showArrow, isHovered, onHover, onLeave }: ServiceItemProps) {
  return (
    <div
      className="border-b border-white/10 px-8 md:px-12 py-8 flex items-center justify-between group cursor-pointer transition-all duration-300"
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      <h3 className={`text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight transition-colors duration-300 ${
        isHighlighted ? 'text-[#FF4D3D]' : isHovered ? 'text-[#FF4D3D]' : 'text-white'
      }`}>
        {text}
      </h3>
      {showArrow && (
        <ArrowRight className="w-12 h-12 md:w-16 md:h-16 text-[#FF4D3D] transition-transform duration-300 group-hover:translate-x-2" strokeWidth={1.5} />
      )}
    </div>
  );
}

export default App;
