import { X, Shield, Gamepad2, CreditCard } from 'lucide-react';
import { motion } from 'framer-motion';

interface ServiceModalProps {
  serviceId: string;
  onClose: () => void;
}

export function ServiceModal({ serviceId, onClose }: ServiceModalProps) {
  const renderContent = () => {
    switch (serviceId) {
      case 'ssd':
        return (
          <div className="space-y-6">
            {/* Zone pricing cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Stonewood */}
              <div className="bg-[#0a0e1a] border border-[#00ff88]/30 rounded-lg p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Shield className="w-5 h-5 text-[#5865f2]" />
                  <h3 className="text-lg font-bold">STONEWOOD</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">SSD 1-5</span>
                    <span className="text-[#5865f2] font-bold">€1</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">SSD 6-10</span>
                    <span className="text-[#5865f2] font-bold">€2</span>
                  </div>
                  <div className="text-xs text-gray-500 mt-4">Per SSD</div>
                </div>
              </div>

              {/* Plankerton */}
              <div className="bg-[#0a0e1a] border border-[#00ff88]/30 rounded-lg p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Shield className="w-5 h-5 text-[#5865f2]" />
                  <h3 className="text-lg font-bold">PLANKERTON</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">SSD 1-5</span>
                    <span className="text-[#5865f2] font-bold">€2</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">SSD 6-10</span>
                    <span className="text-[#5865f2] font-bold">€3</span>
                  </div>
                  <div className="text-xs text-gray-500 mt-4">Per SSD</div>
                </div>
              </div>

              {/* Canny Valley */}
              <div className="bg-[#0a0e1a] border border-[#00ff88]/30 rounded-lg p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Shield className="w-5 h-5 text-[#5865f2]" />
                  <h3 className="text-lg font-bold">CANNY VALLEY</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">SSD 1-5</span>
                    <span className="text-[#5865f2] font-bold">€2.5</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">SSD 6-10</span>
                    <span className="text-[#5865f2] font-bold">€3.5</span>
                  </div>
                  <div className="text-xs text-gray-500 mt-4">Per SSD</div>
                </div>
              </div>

              {/* Twine Peaks */}
              <div className="bg-[#0a0e1a] border border-[#00ff88]/30 rounded-lg p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Shield className="w-5 h-5 text-[#5865f2]" />
                  <h3 className="text-lg font-bold">TWINE PEAKS</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">SSD 1-5</span>
                    <span className="text-[#5865f2] font-bold">€2.5</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">SSD 6-10</span>
                    <span className="text-[#5865f2] font-bold">€3.5</span>
                  </div>
                  <div className="text-xs text-gray-500 mt-4">Per SSD</div>
                </div>
              </div>
            </div>

            {/* How it works */}
            <div className="bg-[#0a0e1a] border border-[#00ff88]/30 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-6 text-center">HOW IT WORKS</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#5865f2]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Gamepad2 className="w-6 h-6 text-[#5865f2]" />
                  </div>
                  <p className="text-sm text-gray-400">Pick your zone</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#5865f2]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <CreditCard className="w-6 h-6 text-[#5865f2]" />
                  </div>
                  <p className="text-sm text-gray-400">Pay per SSD</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#5865f2]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Shield className="w-6 h-6 text-[#5865f2]" />
                  </div>
                  <p className="text-sm text-gray-400">I join and defend</p>
                </div>
              </div>
            </div>

            {/* Payment info */}
            <div className="bg-[#0a0e1a] border border-[#00ff88]/30 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-6 text-center">PAYMENT INFO</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-[#00ff88] mt-1" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z"/>
                  </svg>
                  <div>
                    <p className="font-bold text-sm mb-1">DISCORD</p>
                    <p className="text-[#5865f2] text-sm">German_Soldier</p>
                    <p className="text-gray-400 text-xs">Payment will be discussed in discord</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-[#00ff88] mt-1" viewBox="0 0 512 512" fill="currentColor">
                   <path d="M255.5 15C115.8 15 2 128.8 2 268.5S115.8 522 255.5 522 509 408.2 509 268.5 395.2 15 255.5 15zm0 460.6c-122.7 0-222.1-99.4-222.1-222.1S132.8 31.4 255.5 31.4s222.1 99.4 222.1 222.1-99.4 222.1-222.1 222.1z"/>
<path d="M371.6 295.8c-1.3-11.6-10.9-20.5-22.6-20.5h-76.4V149.6c0-12.3-10-22.3-22.3-22.3H262c-12.3 0-22.3 10-22.3 22.3v125.7h-76.4c-11.7 0-21.3 8.9-22.6 20.5-.4 3.5-.4 7 .1 10.4 2.4 17.4 17 30.7 34.7 30.7h40.7v38.5c0 12.3 10 22.3 22.3 22.3h11.7c12.3 0 22.3-10 22.3-22.3v-38.5h40.7c17.7 0 32.3-13.3 34.7-30.7.5-3.5.5-7 .1-10.4z"/>
                  </svg>
                  <div>
                    <p className="font-bold text-sm mb-1">EPIC GAMES</p>
                    <p className="text-[#5865f2] text-sm">karim42114</p>
                    <p className="text-gray-400 text-xs">Add me as an alternative contact method</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'endurance':
        return (
          <div className="space-y-6">
            {/* Zone pricing cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Stonewood */}
              <div className="bg-[#0a0e1a] border border-[#00ff88]/30 rounded-lg p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Shield className="w-5 h-5 text-[#5865f2]" />
                  <h3 className="text-lg font-bold">STONEWOOD</h3>
                </div>
                <div className="text-center">
                  <span className="text-[#00ff88] text-3xl font-bold">€10</span>
                  <p className="text-xs text-gray-500 mt-2">Full Build</p>
                </div>
              </div>

              {/* Plankerton */}
              <div className="bg-[#0a0e1a] border border-[#00ff88]/30 rounded-lg p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Shield className="w-5 h-5 text-[#5865f2]" />
                  <h3 className="text-lg font-bold">PLANKERTON</h3>
                </div>
                <div className="text-center">
                  <span className="text-[#00ff88] text-3xl font-bold">€15</span>
                  <p className="text-xs text-gray-500 mt-2">Full Build</p>
                </div>
              </div>

              {/* Canny Valley */}
              <div className="bg-[#0a0e1a] border border-[#00ff88]/30 rounded-lg p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Shield className="w-5 h-5 text-[#5865f2]" />
                  <h3 className="text-lg font-bold">CANNY VALLEY</h3>
                </div>
                <div className="text-center">
                  <span className="text-[#00ff88] text-3xl font-bold">€20</span>
                  <p className="text-xs text-gray-500 mt-2">Full Build</p>
                </div>
              </div>

              {/* Twine Peaks */}
              <div className="bg-[#0a0e1a] border border-[#00ff88]/30 rounded-lg p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Shield className="w-5 h-5 text-[#5865f2]" />
                  <h3 className="text-lg font-bold">TWINE PEAKS</h3>
                </div>
                <div className="text-center">
                  <span className="text-[#00ff88] text-3xl font-bold">€25</span>
                  <p className="text-xs text-gray-500 mt-2">Full Build</p>
                </div>
              </div>
            </div>

            <div className="bg-[#0a0e1a] border border-gray-800 rounded-lg p-6">
              <h3 className="text-lg font-bold mb-4 text-[#00ff88]">Endurance Build Service</h3>
              <p className="text-gray-400 mb-4">
                I will build a complete AFK endurance base for your selected zone. All builds are optimized for maximum efficiency and require minimal player input.
              </p>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="text-[#00ff88] mt-1">•</span>
                  <span>Full trap tunnel system</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00ff88] mt-1">•</span>
                  <span>Optimized spawn control</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00ff88] mt-1">•</span>
                  <span>AFK safe room included</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00ff88] mt-1">•</span>
                  <span>All zones available (Stonewood, Plankerton, Canny Valley, Twine Peaks)</span>
                </li>
              </ul>
            </div>
          </div>
        );

      case 'msk':
        return (
          <div className="space-y-6">
            {/* MSK Carry Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* MSK Carry */}
              <div className="bg-[#0a0e1a] border border-gray-800 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-[#00ff88]">MSK CARRY</h3>
                  <span className="text-[#5865f2] text-2xl font-bold">€5</span>
                </div>
                <div className="space-y-3 text-sm text-gray-400">
                  <p className="font-medium text-white mb-2">Requirements:</p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-[#00ff88] mt-1">•</span>
                      <span>SSD 5 Twine Peaks completed</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#00ff88] mt-1">•</span>
                      <span>MSK prequest completed</span>
                    </li>
                  </ul>
                  <div className="mt-4 pt-4 border-t border-gray-700">
                    <p className="font-medium text-white">What you receive:</p>
                    <p className="text-xs mt-1">One of the 5 mythic weapons</p>
                  </div>
                </div>
              </div>

              {/* Full MSK Carry */}
              <div className="bg-[#0a0e1a] border border-[#00ff88]/30 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-[#00ff88]">FULL BUNDLE MSK CARRY</h3>
                  <span className="text-xs bg-[#00ff88]/10 text-[#00ff88] px-3 py-1 rounded-full">COMPLETE PACKAGE</span>
                </div>
                <div className="space-y-3 text-sm text-gray-400">
                  <p className="font-medium text-white mb-2">This service includes:</p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-[#00ff88] mt-1">•</span>
                      <span>SSD 1-5 Twine Peaks carry</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#00ff88] mt-1">•</span>
                      <span>Pre MSK quest completion</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#00ff88] mt-1">•</span>
                      <span>MSK carry + mythic weapon</span>
                    </li>
                  </ul>
                  <div className="mt-4 pt-4 border-t border-gray-700">
                    <p className="text-xs text-gray-500">Contact for pricing</p>
                  </div>
                </div>
              </div>
            </div>

            {/* How it works */}
            <div className="bg-[#0a0e1a] border border-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-6 text-center">HOW IT WORKS</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#5865f2]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Shield className="w-6 h-6 text-[#5865f2]" />
                  </div>
                  <p className="text-sm text-gray-400">Choose your package</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#5865f2]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Gamepad2 className="w-6 h-6 text-[#5865f2]" />
                  </div>
                  <p className="text-sm text-gray-400">I complete the requirements</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#5865f2]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <CreditCard className="w-6 h-6 text-[#5865f2]" />
                  </div>
                  <p className="text-sm text-gray-400">Get your mythic weapon</p>
                </div>
              </div>
            </div>

            {/* Payment info */}
            <div className="bg-[#0a0e1a] border border-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-6 text-center">PAYMENT INFO</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-[#00ff88] mt-1" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z"/>
                  </svg>
                  <div>
                    <p className="font-bold text-sm mb-1">DISCORD</p>
                    <p className="text-[#5865f2] text-sm">German_Soldier</p>
                    <p className="text-gray-400 text-xs">Payment will be discussed in discord</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[#00ff88] mt-1" viewBox="0 0 512 512" fill="currentColor">
                    <path d="M255.5 15C115.8 15 2 128.8 2 268.5S115.8 522 255.5 522 509 408.2 509 268.5 395.2 15 255.5 15zm0 460.6c-122.7 0-222.1-99.4-222.1-222.1S132.8 31.4 255.5 31.4s222.1 99.4 222.1 222.1-99.4 222.1-222.1 222.1z"/>
                    <path d="M371.6 295.8c-1.3-11.6-10.9-20.5-22.6-20.5h-76.4V149.6c0-12.3-10-22.3-22.3-22.3H262c-12.3 0-22.3 10-22.3 22.3v125.7h-76.4c-11.7 0-21.3 8.9-22.6 20.5-.4 3.5-.4 7 .1 10.4 2.4 17.4 17 30.7 34.7 30.7h40.7v38.5c0 12.3 10 22.3 22.3 22.3h11.7c12.3 0 22.3-10 22.3-22.3v-38.5h40.7c17.7 0 32.3-13.3 34.7-30.7.5-3.5.5-7 .1-10.4z"/>
                  </svg>
                  <div>
                    <p className="font-bold text-sm mb-1">EPIC GAMES</p>
                    <p className="text-[#5865f2] text-sm">karim42114</p>
                    <p className="text-gray-400 text-xs">Add me as an alternative contact method</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'extras':
        return (
          <div className="space-y-6">
            <div className="bg-[#0a0e1a] border border-gray-800 rounded-lg p-6">
              <h3 className="text-lg font-bold mb-4 text-[#00ff88]">Additional Services</h3>
              <div className="space-y-4">
                <div className="border-b border-gray-800 pb-3">
                  <div className="flex justify-between items-center mb-2">
                    <p className="font-medium">Upgrade Base</p>
                    <span className="text-[#5865f2] font-bold">€6</span>
                  </div>
                  <p className="text-sm text-gray-400">I will upgrade everything in ur base (any zone)</p>
                </div>
                <div className="border-b border-gray-800 pb-3">
                  <div className="flex justify-between items-center mb-2">
                    <p className="font-medium">Resources Pack (1k)</p>
                    <span className="text-[#5865f2] font-bold">€5</span>
                  </div>
                  <p className="text-sm text-gray-400 mb-2">U can choose any of the 4 resources these are:</p>
                  <ul className="text-xs text-gray-500 space-y-1 ml-4">
                    <li>• Eye of the Storm</li>
                    <li>• Lightning in a Bottle</li>
                    <li>• Pure Drop of Rain</li>
                    <li>• Storm Shard</li>
                  </ul>
                </div>
                <div className="border-b border-gray-800 pb-3">
                  <p className="font-medium">Bundle Deals</p>
                  <p className="text-sm text-gray-400">Get multiple SSDs at a discounted rate</p>
                </div>
                <div className="pb-3">
                  <p className="font-medium">Rush Service</p>
                  <p className="text-sm text-gray-400">Priority completion within 24 hours</p>
                </div>
              </div>
            </div>

            {/* Payment info */}
            <div className="bg-[#0a0e1a] border border-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-6 text-center">PAYMENT INFO</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-[#00ff88] mt-1" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z"/>
                  </svg>
                  <div>
                    <p className="font-bold text-sm mb-1">DISCORD</p>
                    <p className="text-[#5865f2] text-sm">German_Soldier</p>
                    <p className="text-gray-400 text-xs">Payment will be discussed in discord</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-[#00ff88] mt-1" viewBox="0 0 512 512" fill="currentColor">
                    <path d="M255.5 15C115.8 15 2 128.8 2 268.5S115.8 522 255.5 522 509 408.2 509 268.5 395.2 15 255.5 15zm0 460.6c-122.7 0-222.1-99.4-222.1-222.1S132.8 31.4 255.5 31.4s222.1 99.4 222.1 222.1-99.4 222.1-222.1 222.1z"/>
                    <path d="M371.6 295.8c-1.3-11.6-10.9-20.5-22.6-20.5h-76.4V149.6c0-12.3-10-22.3-22.3-22.3H262c-12.3 0-22.3 10-22.3 22.3v125.7h-76.4c-11.7 0-21.3 8.9-22.6 20.5-.4 3.5-.4 7 .1 10.4 2.4 17.4 17 30.7 34.7 30.7h40.7v38.5c0 12.3 10 22.3 22.3 22.3h11.7c12.3 0 22.3-10 22.3-22.3v-38.5h40.7c17.7 0 32.3-13.3 34.7-30.7.5-3.5.5-7 .1-10.4z"/>
                  </svg>
                  <div>
                    <p className="font-bold text-sm mb-1">EPIC GAMES</p>
                    <p className="text-[#5865f2] text-sm">karim42114</p>
                    <p className="text-gray-400 text-xs">Add me as an alternative contact method</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'mission':
        return (
          <div className="space-y-6">
            {/* Mission Carry Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Mission Carry */}
              <div className="bg-[#0a0e1a] border border-[#00ff88]/30 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-[#00ff88]">MISSION CARRY</h3>
                  <span className="text-[#5865f2] text-2xl font-bold">€1.5</span>
                </div>
                <div className="space-y-3 text-sm text-gray-400">
                  <p className="text-white">Carry in any powerlevel</p>
                  <div className="mt-4 pt-4 border-t border-gray-700">
                    <p className="text-xs text-gray-500">Per mission</p>
                  </div>
                </div>
              </div>

              {/* Ventures Carry */}
              <div className="bg-[#0a0e1a] border border-[#00ff88]/30 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-[#00ff88]">VENTURES CARRY</h3>
                  <span className="text-[#5865f2] text-2xl font-bold">€1.5</span>
                </div>
                <div className="space-y-3 text-sm text-gray-400">
                  <p className="text-white">Carry in any powerlevel</p>
                  <div className="mt-4 pt-4 border-t border-gray-700">
                    <p className="text-xs text-gray-500">Per mission</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Special Full Ventures Carry */}
            <div className="bg-[#0a0e1a] border border-[#00ff88]/30 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-[#00ff88]">SPECIAL FULL VENTURES CARRY</h3>
                <span className="text-xs bg-[#00ff88]/10 text-[#00ff88] px-3 py-1 rounded-full">COMPLETE PACKAGE</span>
              </div>
              <div className="space-y-3 text-sm text-gray-400">
                <p className="text-white">I will carry u from level 1-50 in ventures</p>
                <p className="text-gray-400">Price can be discussed when on a different level</p>
              </div>
            </div>

            {/* Important Note */}
            <div className="bg-[#5865f2]/10 border border-[#5865f2]/30 rounded-lg p-4">
              <div className="flex gap-3">
                <span className="text-[#5865f2] text-xl">ℹ️</span>
                <div>
                  <p className="text-sm text-white font-medium mb-1">Important Note for Ventures:</p>
                  <p className="text-xs text-gray-400">Carry wont be available from start of each venture season for about 1-2 weeks</p>
                </div>
              </div>
            </div>

            {/* Payment info */}
            <div className="bg-[#0a0e1a] border border-[#00ff88]/30 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-6 text-center">PAYMENT INFO</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-[#00ff88] mt-1" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z"/>
                  </svg>
                  <div>
                    <p className="font-bold text-sm mb-1">DISCORD</p>
                    <p className="text-[#5865f2] text-sm">German_Soldier</p>
                    <p className="text-gray-400 text-xs">Payment will be discussed in discord</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-[#00ff88] mt-1" viewBox="0 0 512 512" fill="currentColor">
                    <path d="M255.5 15C115.8 15 2 128.8 2 268.5S115.8 522 255.5 522 509 408.2 509 268.5 395.2 15 255.5 15zm0 460.6c-122.7 0-222.1-99.4-222.1-222.1S132.8 31.4 255.5 31.4s222.1 99.4 222.1 222.1-99.4 222.1-222.1 222.1z"/><path d="M371.6 295.8c-1.3-11.6-10.9-20.5-22.6-20.5h-76.4V149.6c0-12.3-10-22.3-22.3-22.3H262c-12.3 0-22.3 10-22.3 22.3v125.7h-76.4c-11.7 0-21.3 8.9-22.6 20.5-.4 3.5-.4 7 .1 10.4 2.4 17.4 17 30.7 34.7 30.7h40.7v38.5c0 12.3 10 22.3 22.3 22.3h11.7c12.3 0 22.3-10 22.3-22.3v-38.5h40.7c17.7 0 32.3-13.3 34.7-30.7.5-3.5.5-7 .1-10.4z"/>
                  </svg>
                  <div>
                    <p className="font-bold text-sm mb-1">EPIC GAMES</p>
                    <p className="text-[#5865f2] text-sm">karim42114</p>
                    <p className="text-gray-400 text-xs">Add me as an alternative contact method</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'event':
        return (
          <div className="space-y-6">
            <div className="bg-[#0a0e1a] border border-[#00ff88]/30 rounded-lg p-12">
              <div className="text-center">
                <h3 className="text-3xl font-bold text-[#00ff88] mb-4">COMING SOON...</h3>
                <p className="text-gray-400">Event carry services will be available soon</p>
              </div>
            </div>
          </div>
        );

      case 'safe':
        return (
          <div className="space-y-4">
            <div className="bg-[#0a0e1a] border border-gray-800 rounded-lg p-6">
              <h3 className="text-lg font-bold mb-4 text-[#00ff88]">Why Choose Us?</h3>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#00ff88]/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-[#00ff88]">✓</span>
                  </div>
                  <div>
                    <p className="font-medium text-white">100% Safe</p>
                    <p className="text-xs">All services are performed manually, no bots or cheats</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#00ff88]/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-[#00ff88]">✓</span>
                  </div>
                  <div>
                    <p className="font-medium text-white">Trusted Service</p>
                    <p className="text-xs">10 satisfied customers with verified vouches</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#00ff88]/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-[#00ff88]">✓</span>
                  </div>
                  <div>
                    <p className="font-medium text-white">Fast Delivery</p>
                    <p className="text-xs">Most orders completed within 24-48 hours</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#00ff88]/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-[#00ff88]">✓</span>
                  </div>
                  <div>
                    <p className="font-medium text-white">Professional Support</p>
                    <p className="text-xs">Always available to answer questions and provide help</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        );

      case 'payment':
        return (
          <div className="space-y-6">
            <div className="bg-[#0a0e1a] border border-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-6 text-center">CONTACT FOR PAYMENT</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-[#00ff88] mt-1" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z"/>
                  </svg>
                  <div>
                    <p className="font-bold text-sm mb-1">DISCORD</p>
                    <p className="text-[#5865f2] text-sm">German_Soldier</p>
                    <p className="text-gray-400 text-xs">Payment will be discussed in discord</p>
                  </div>
                </div>

<div className="flex items-start gap-3">
  <svg className="w-5 h-5 text-[#00ff88] mt-1" viewBox="0 0 512 512" fill="currentColor">
    <path d="M255.5 15C115.8 15 2 128.8 2 268.5S115.8 522 255.5 522 509 408.2 509 268.5 395.2 15 255.5 15zm0 460.6c-122.7 0-222.1-99.4-222.1-222.1S132.8 31.4 255.5 31.4s222.1 99.4 222.1 222.1-99.4 222.1-222.1 222.1z"/>
    <path d="M371.6 295.8c-1.3-11.6-10.9-20.5-22.6-20.5h-76.4V149.6c0-12.3-10-22.3-22.3-22.3H262c-12.3 0-22.3 10-22.3 22.3v125.7h-76.4c-11.7 0-21.3 8.9-22.6 20.5-.4 3.5-.4 7 .1 10.4 2.4 17.4 17 30.7 34.7 30.7h40.7v38.5c0 12.3 10 22.3 22.3 22.3h11.7c12.3 0 22.3-10 22.3-22.3v-38.5h40.7c17.7 0 32.3-13.3 34.7-30.7.5-3.5.5-7 .1-10.4z"/>
  </svg>
  <div>
    <p className="font-bold text-sm mb-1">EPIC GAMES</p>
    <p className="text-[#5865f2] text-sm">karim42114</p>
    <p className="text-gray-400 text-xs">Add me as an alternative contact method</p>
  </div>
</div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-[#0f1421] border border-[#00ff88]/20 rounded-xl p-6 md:p-8 max-w-4xl w-full my-8 shadow-[0_0_30px_rgba(0,255,136,0.1)]"
      >
        {/* Header */}
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-2xl font-bold text-[#00ff88] mb-1">
              {serviceId === 'ssd' && 'SSD CARRY SERVICE'}
              {serviceId === 'endurance' && 'ENDURANCE BUILDS'}
              {serviceId === 'msk' && 'MSK CARRY'}
              {serviceId === 'mission' && 'MISSION CARRY'}
              {serviceId === 'event' && 'EVENT CARRY'}
              {serviceId === 'extras' && 'EXTRA SERVICES'}
              {serviceId === 'safe' && '100% SAFE & TRUSTWORTHY'}
              {serviceId === 'payment' && 'ORDER NOW'}
            </h2>
            <p className="text-gray-400 text-sm">
              {serviceId === 'ssd' && 'All zones full carry'}
              {serviceId === 'endurance' && 'Full AFK base designs for all zones'}
              {serviceId === 'msk' && 'MSK carry options'}
              {serviceId === 'mission' && 'Mission carrys + ventures'}
              {serviceId === 'event' && 'Survive the horde + frostnite + dungeons'}
              {serviceId === 'extras' && 'Upgrades, bundles, and add-ons'}
              {serviceId === 'safe' && 'Your trusted Fortnite STW service provider'}
              {serviceId === 'payment' && 'Contact me to get started'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-[#00ff88] transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="max-h-[calc(100vh-200px)] overflow-y-auto pr-2">
          {renderContent()}
        </div>
      </motion.div>
    </motion.div>
  );
}