import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Clock, Calendar, ChevronRight, Menu, X, ArrowRight } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Itinerary', href: '#itinerary' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Blog', href: '#blog' },
  { name: 'Contact', href: '#contact' },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#home" className={`text-xl md:text-2xl font-bold font-['Montserrat'] tracking-tight ${isScrolled ? 'text-stone-800' : 'text-white'}`}>
          Junior's <span className="text-orange-500">Zimbabwe Adventure</span>
        </a>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`font-semibold hover:text-orange-500 transition-colors ${isScrolled ? 'text-stone-600' : 'text-white/90'}`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Mobile Nav Toggle */}
        <button 
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className={isScrolled ? "text-stone-800" : "text-white"} size={28} />
          ) : (
            <Menu className={isScrolled ? "text-stone-800" : "text-white"} size={28} />
          )}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-lg py-4 px-6 md:hidden flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setMobileMenuOpen(false)}
                className="text-stone-800 font-medium text-lg hover:text-orange-500"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.pexels.com/photos/27878405/pexels-photo-27878405.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1080&w=1920" 
          alt="Victoria Falls" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-stone-900/40"></div>
      </div>
      
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-20">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-lg"
        >
          From Harare to <br/><span className="text-orange-400">Victoria Falls</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-xl md:text-2xl text-white/90 mb-10 font-light drop-shadow-md"
        >
          Junior's Journey
        </motion.p>
        
        <motion.a 
          href="#itinerary"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all hover:scale-105 hover:shadow-xl"
        >
          Explore the Journey
          <ChevronRight size={20} />
        </motion.a>
      </div>
    </section>
  );
};

const Itinerary = () => {
  const stops = [
    {
      title: "Harare",
      description: "The journey begins in the bustling capital city. Stocking up on supplies and enjoying the vibrant urban culture before heading out onto the open road.",
      time: "Day 1 - 8:00 AM",
      icon: MapPin,
    },
    {
      title: "Bungwe",
      description: "A scenic mid-way stop. The landscapes transition into wilder territories. Perfect for a quick rest, a bite to eat, and some incredible photography.",
      time: "Day 1 - 2:30 PM",
      icon: Clock,
    },
    {
      title: "Victoria Falls",
      description: "Arriving at the majestic Mosi-oa-Tunya. The thunderous roar of the falls welcomes us to the ultimate destination of our grand road trip.",
      time: "Day 2 - 10:00 AM",
      icon: Calendar,
    }
  ];

  return (
    <section id="itinerary" className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4 font-['Montserrat'] text-stone-800"
          >
            The <span className="text-orange-500">Itinerary</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-stone-600"
          >
            Following the road from the capital to the smoke that thunders.
          </motion.p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-[27px] md:left-1/2 top-4 bottom-4 w-1 bg-orange-200 transform md:-translate-x-1/2 rounded-full"></div>
          
          <div className="space-y-16 relative">
            {stops.map((stop, index) => (
              <motion.div 
                key={stop.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`flex flex-col md:flex-row items-start md:items-center gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="flex-1 w-full pl-20 md:pl-0 text-left md:text-right">
                  {index % 2 === 0 ? (
                    <div className="md:text-left">
                      <h3 className="text-2xl font-bold font-['Montserrat'] text-stone-800 mb-2">{stop.title}</h3>
                      <p className="inline-block px-3 py-1 bg-orange-100 text-orange-600 text-sm font-semibold rounded-full mb-3">{stop.time}</p>
                      <p className="text-stone-600 leading-relaxed text-lg">{stop.description}</p>
                    </div>
                  ) : (
                    <div>
                      <h3 className="text-2xl font-bold font-['Montserrat'] text-stone-800 mb-2">{stop.title}</h3>
                      <p className="inline-block px-3 py-1 bg-orange-100 text-orange-600 text-sm font-semibold rounded-full mb-3">{stop.time}</p>
                      <p className="text-stone-600 leading-relaxed text-lg">{stop.description}</p>
                    </div>
                  )}
                </div>
                
                <div className="absolute left-1 md:static md:left-auto mt-2 md:mt-0 transform translate-x-0 md:translate-x-0 w-14 h-14 bg-orange-500 rounded-full flex items-center justify-center border-4 border-white shadow-lg z-10 shrink-0 mx-auto">
                  <stop.icon className="text-white" size={24} />
                </div>
                
                <div className="flex-1 hidden md:block"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    { src: "https://images.pexels.com/photos/16241865/pexels-photo-16241865.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800", alt: "Victoria Falls View" },
    { src: "https://images.pexels.com/photos/11760864/pexels-photo-11760864.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800", alt: "Elephants in Zimbabwe" },
    { src: "https://images.pexels.com/photos/30172599/pexels-photo-30172599.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800", alt: "Victoria Falls Bridge" },
    { src: "https://images.pexels.com/photos/7046451/pexels-photo-7046451.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800", alt: "Wildlife Impala" },
    { src: "https://images.pexels.com/photos/32415783/pexels-photo-32415783.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800", alt: "River Mist" },
    { src: "https://images.pexels.com/photos/37919510/pexels-photo-37919510.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800", alt: "Leopard Close Up" }
  ];

  return (
    <section id="gallery" className="py-24 bg-stone-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4 font-['Montserrat'] text-stone-800"
          >
            Journey <span className="text-orange-500">Gallery</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-stone-600 max-w-2xl mx-auto"
          >
            A visual diary of the diverse landscapes and incredible wildlife encountered along the way.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative aspect-[4/3] overflow-hidden rounded-xl cursor-pointer group"
              onClick={() => setSelectedImage(img.src)}
            >
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/30 transition-colors duration-300 flex items-center justify-center">
                <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-semibold tracking-wide">
                  View Image
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-stone-900/90 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white hover:text-orange-400 transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X size={40} />
            </button>
            <motion.img 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selectedImage} 
              alt="Expanded view" 
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const Blog = () => {
  const posts = [
    {
      title: "Day 1: Leaving Harare Behind",
      excerpt: "Packing the Land Cruiser and saying goodbye to the city noise. The open road calls, and the anticipation of the wild is palpable.",
      image: "https://images.pexels.com/photos/37157007/pexels-photo-37157007.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
      date: "Oct 12, 2026",
    },
    {
      title: "The Mist of Victoria Falls",
      excerpt: "Feeling the spray from miles away. Nothing prepares you for the sheer power and volume of water cascading into the gorge below.",
      image: "https://images.pexels.com/photos/36468006/pexels-photo-36468006.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
      date: "Oct 14, 2026",
    }
  ];

  return (
    <section id="blog" className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold mb-4 font-['Montserrat'] text-stone-800"
            >
              Travel <span className="text-orange-500">Stories</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-stone-600"
            >
              Read about the personal experiences, challenges, and awe-inspiring moments from the road.
            </motion.p>
          </div>
          <motion.a 
            href="#"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="hidden md:inline-flex items-center gap-2 text-orange-500 font-semibold hover:text-orange-600 transition-colors"
          >
            View all posts <ArrowRight size={20} />
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {posts.map((post, index) => (
            <motion.article 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-stone-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 group flex flex-col"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <p className="text-sm font-semibold text-orange-500 mb-3">{post.date}</p>
                <h3 className="text-2xl font-bold font-['Montserrat'] text-stone-800 mb-4 group-hover:text-orange-500 transition-colors">
                  {post.title}
                </h3>
                <p className="text-stone-600 mb-6 flex-1 line-clamp-3">
                  {post.excerpt}
                </p>
                <a href="#" className="inline-flex items-center gap-2 text-stone-800 font-semibold hover:text-orange-500 transition-colors mt-auto w-fit">
                  Read More <ArrowRight size={18} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
        
        <div className="mt-10 text-center md:hidden">
          <a href="#" className="inline-flex items-center gap-2 text-orange-500 font-semibold hover:text-orange-600 transition-colors">
            View all posts <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-stone-900 text-stone-300 py-16">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 border-b border-stone-800 pb-12">
          
          <div>
            <h4 className="text-2xl font-bold font-['Montserrat'] text-white mb-6">
              Junior's <span className="text-orange-500">Zimbabwe Adventure</span>
            </h4>
            <p className="text-stone-400 mb-6 max-w-sm leading-relaxed">
              Documenting the wild, untamed beauty of Zimbabwe, one kilometer at a time. Join the adventure from Harare to Victoria Falls.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-orange-500 hover:text-white transition-all">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-orange-500 hover:text-white transition-all">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-orange-500 hover:text-white transition-all">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold font-['Montserrat'] text-white mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-stone-400 hover:text-orange-500 transition-colors inline-block">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold font-['Montserrat'] text-white mb-6">Newsletter</h4>
            <p className="text-stone-400 mb-4">Subscribe to get updates on the latest travel stories and photography.</p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-stone-800 text-white px-4 py-3 rounded-l-md focus:outline-none focus:ring-1 focus:ring-orange-500 w-full"
                required
              />
              <button 
                type="submit" 
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-r-md font-semibold transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
          
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-stone-500 text-sm">
          <p>&copy; {currentYear} Junior's Zimbabwe Adventure. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-stone-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-stone-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="bg-[#fcfaf8] text-stone-800 font-['Open_Sans'] selection:bg-orange-200">
      <Header />
      <main>
        <Hero />
        <Itinerary />
        <Gallery />
        <Blog />
      </main>
      <Footer />
    </div>
  );
}