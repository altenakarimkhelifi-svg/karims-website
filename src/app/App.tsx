import { useState } from 'react';
import { Shield, Building2, Users, Sparkles, ThumbsUp, ShoppingCart, CheckCircle2, X, Gamepad2, CreditCard, Hammer, Sword, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ServiceModal } from './components/ServiceModal';

interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  link: string;
}

const services: Service[] = [
  {
    id: 'endurance',
    title: 'ENDURANCE BUILDS',
    description: 'Full AFK base designs for all zones.',
    icon: <Building2 className="w-8 h-8" />,
    link: 'View Pricing',
  },
  {
    id: 'ssd',
    title: 'SSD CARRY',
    description: 'All zones full carry.',
    icon: <Shield className="w-8 h-8" />,
    link: 'View Pricing',
  },
  {
    id: 'msk',
    title: 'MSK SERVICE',
    description: 'Mythic Storm King carries and full service.',
    icon: <Sword className="w-8 h-8" />,
    link: 'View Service',
  },
  {
    id: 'mission',
    title: 'MISSION CARRY',
    description: 'Mission carrys + ventures',
    icon: <Zap className="w-8 h-8" />,
    link: 'View Services',
  },
  {
    id: 'event',
    title: 'EVENT CARRY',
    description: 'Survive the horde + frostnite + dungeons',
    icon: <Sparkles className="w-8 h-8" />,
    link: 'View Events',
  },
  {
    id: 'extras',
    title: 'EXTRA SERVICES',
    description: 'Upgrades, bundles, and add-ons.',
    icon: <Hammer className="w-8 h-8" />,
    link: 'View Extras',
  },
  {
    id: 'safe',
    title: '100% SAFE',
    description: 'And trust worthy.',
    icon: <CheckCircle2 className="w-8 h-8" />,
    link: 'Learn More',
  },
];

export default function App() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const openModal = (serviceId: string) => {
    setActiveModal(serviceId);
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  return (
    <div className="min-h-screen w-full bg-[#0a0e1a] text-white relative overflow-hidden">
      {/* Blurry background image */}
      <div className="fixed inset-0 z-0">
        <img 
          src="/public/images.jpg"
          alt="Bild" 
          className="w-full h-full object-cover blur-[8px] opacity-20"
        />
        <div className="absolute inset-0 bg-[#0a0e1a]/70" />
      </div>

      {/* Subtle background pattern */}
      <div className="fixed inset-0 opacity-5 z-[1]">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(0, 255, 136, 0.15) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>

      {/* Ambient glow effects */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[#00ff88] opacity-5 blur-[120px] rounded-full pointer-events-none z-[2]" />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-12">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="relative">
              <Shield className="w-10 h-10 text-[#00ff88]" strokeWidth={2} />
              <div className="absolute inset-0 bg-[#00ff88] blur-lg opacity-50" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-wide">
              KARIM´S <span className="text-[#00ff88]">BUILDS</span>
            </h1>
          </div>
          <p className="text-gray-400 text-lg mb-8">Fortnite Save The World Services</p>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#00ff88] hover:bg-[#00dd77] text-black px-8 py-3 rounded-lg font-semibold transition-all duration-300 shadow-[0_0_20px_rgba(0,255,136,0.3)] hover:shadow-[0_0_30px_rgba(0,255,136,0.5)] flex items-center gap-2 mx-auto"
            onClick={() => openModal('payment')}
          >
            <ShoppingCart className="w-5 h-5" />
            ORDER NOW
          </motion.button>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl w-full mb-16">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredCard(service.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className="relative group"
            >
              <div
                className={`bg-[#0f1421] border rounded-xl p-6 h-full transition-all duration-300 ${
                  hoveredCard === service.id
                    ? 'border-[#00ff88] shadow-[0_0_30px_rgba(0,255,136,0.2)]'
                    : 'border-gray-800 hover:border-gray-700'
                }`}
              >
                {/* Icon */}
                <div className="flex justify-center mb-4">
                  <div
                    className={`p-4 rounded-full transition-all duration-300 ${
                      hoveredCard === service.id
                        ? 'bg-[#00ff88]/10 text-[#00ff88]'
                        : 'bg-gray-800/50 text-gray-400'
                    }`}
                  >
                    {service.icon}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-center mb-3 tracking-wide">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-center text-sm mb-6">
                  {service.description}
                </p>

                {/* Link */}
                <div className="text-center">
                  <button
                    className={`text-sm font-medium transition-colors duration-300 ${
                      hoveredCard === service.id
                        ? 'text-[#00ff88]'
                        : 'text-[#00ff88]/70 hover:text-[#00ff88]'
                    }`}
                    onClick={() => openModal(service.id)}
                  >
                    {service.link} →
                  </button>
                </div>

                {/* Hover glow effect */}
                {hoveredCard === service.id && (
                  <motion.div
                    layoutId="cardGlow"
                    className="absolute inset-0 bg-[#00ff88]/5 rounded-xl pointer-events-none"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer - Contact Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-8 text-sm text-gray-400"
        >
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-[#00ff88]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z"/>
            </svg>
            <span>Discord: <span className="text-white font-medium">German_Soldier</span></span>
          </div>

          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-[#00ff88]" viewBox="0 0 512 512" fill="currentColor">
              <path d="M255.5 15C115.8 15 2 128.8 2 268.5S115.8 522 255.5 522 509 408.2 509 268.5 395.2 15 255.5 15zm0 460.6c-122.7 0-222.1-99.4-222.1-222.1S132.8 31.4 255.5 31.4s222.1 99.4 222.1 222.1-99.4 222.1-222.1 222.1z"/><path d="M371.6 295.8c-1.3-11.6-10.9-20.5-22.6-20.5h-76.4V149.6c0-12.3-10-22.3-22.3-22.3H262c-12.3 0-22.3 10-22.3 22.3v125.7h-76.4c-11.7 0-21.3 8.9-22.6 20.5-.4 3.5-.4 7 .1 10.4 2.4 17.4 17 30.7 34.7 30.7h40.7v38.5c0 12.3 10 22.3 22.3 22.3h11.7c12.3 0 22.3-10 22.3-22.3v-38.5h40.7c17.7 0 32.3-13.3 34.7-30.7.5-3.5.5-7 .1-10.4z"/>
            </svg>
            <span>Epic: <span className="text-white font-medium">karim42114</span></span>
          </div>
        </motion.div>
      </div>

      {/* Scanline effect */}
      <div className="fixed inset-0 pointer-events-none z-20 opacity-[0.02]">
        <div className="w-full h-full bg-[linear-gradient(0deg,transparent_0%,rgba(0,255,136,0.3)_50%,transparent_100%)] bg-[length:100%_4px] animate-[scan_8s_linear_infinite]" />
      </div>

      <style>{`
        @keyframes scan {
          0% {
            background-position: 0 0;
          }
          100% {
            background-position: 0 100vh;
          }
        }
      `}</style>

      {/* Modals */}
      <AnimatePresence>
        {activeModal && (
          <ServiceModal
            serviceId={activeModal}
            onClose={closeModal}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

<div className="fixed inset-0 z-0">
  <img 
    src="/images.jpg" 
    alt="Bild" 
    className="w-full h-full object-cover opacity-100" 
  />
  <div className="absolute inset-0 bg-[#0a0e1a]/10" />
</div>