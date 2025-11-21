import React, { useState, useEffect, ReactNode } from 'react';

const Star: React.FC<{ style: React.CSSProperties }> = ({ style }) => <div className="star" style={style}></div>;

const GalaxyBackground: React.FC = () => {
    const [stars, setStars] = useState<React.ReactElement[]>([]);

    useEffect(() => {
        const generateStars = () => {
            const newStars = [];
            // Increased star count for better immersion
            const numStars = window.innerWidth > 768 ? 300 : 150;
            for (let i = 0; i < numStars; i++) {
                const style: React.CSSProperties = {
                    left: `${Math.random() * 100}%`, // Use % relative to the 200% width container
                    top: `${Math.random() * 100}%`,
                    width: `${Math.random() * 2.5 + 0.5}px`,
                    height: `${Math.random() * 2.5 + 0.5}px`,
                    opacity: Math.random() * 0.8 + 0.2,
                    animationDuration: `${Math.random() * 3 + 2}s`, 
                    animationDelay: `${Math.random() * 5}s`,
                };
                newStars.push(<Star key={i} style={style} />);
            }
            setStars(newStars);
        };

        generateStars();
        window.addEventListener('resize', generateStars);
        return () => window.removeEventListener('resize', generateStars);
    }, []);

    return (
        <div className="galaxy-container">
            {stars}
            <div className="nebula nebula-1"></div>
            <div className="nebula nebula-2"></div>
            <div className="nebula nebula-3"></div>
            <div className="nebula nebula-4"></div>
        </div>
    );
};

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-[100] p-4 transition-opacity duration-300" onClick={onClose}>
      <div className="bg-[#110a1f] border border-white/10 rounded-3xl shadow-2xl shadow-purple-900/30 w-full max-w-3xl max-h-[85vh] flex flex-col animate-fade-in" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center p-6 border-b border-white/5 bg-[#110a1f] rounded-t-3xl sticky top-0 z-10">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-purple-400">{title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors text-3xl leading-none focus:outline-none" aria-label="Close Modal">&times;</button>
        </div>
        <div className="p-6 md:p-10 text-gray-300 leading-relaxed overflow-y-auto custom-scrollbar">
          {children}
        </div>
        <div className="p-4 border-t border-white/5 bg-[#110a1f] rounded-b-3xl text-right">
             <button onClick={onClose} className="px-6 py-2 bg-white/10 hover:bg-white/20 rounded-full text-white text-sm font-medium transition-colors">Close</button>
        </div>
      </div>
    </div>
  );
};


const Layout: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [activeModal, setActiveModal] = useState<string | null>(null);
  
  const footerLinks = ["About", "Contact", "Guide", "Privacy Policy", "Terms of Service", "DMCA"];

  return (
    <div className="relative min-h-screen text-gray-100 selection:bg-pink-500/30 flex flex-col font-sans overflow-hidden">
      <GalaxyBackground />
      
      <header className="fixed w-full top-0 z-50 transition-all duration-300 bg-black/20 backdrop-blur-lg border-b border-white/5">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-3 hover:scale-105 transition-transform duration-300">
               <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
                 <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
               </div>
               <a href="/" className="text-2xl font-bold tracking-tight text-white">
                 US<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Holiday</span>
               </a>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
                <button onClick={() => setActiveModal("About")} className="text-sm font-medium text-gray-300 hover:text-white transition-colors">About</button>
                <button onClick={() => setActiveModal("Contact")} className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Contact</button>
                <button onClick={() => setActiveModal("Guide")} className="group flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/5 hover:border-white/20 transition-all hover:scale-105 active:scale-95">
                    <span className="text-sm font-medium text-white">Guide</span>
                    <svg className="w-4 h-4 text-purple-300 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </button>
            </div>

            {/* Mobile Menu Trigger */}
            <button className="md:hidden text-gray-300 hover:text-white p-2" onClick={() => setActiveModal("Guide")} aria-label="Open Guide">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </button>
        </nav>
      </header>

      <main className="flex-grow pt-28 px-4 w-full flex flex-col items-center">
        {children}
      </main>

      <footer className="w-full bg-black/40 backdrop-blur-xl border-t border-white/5 mt-24 py-16">
          <div className="container mx-auto px-4">
              <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-10">
                  {footerLinks.map(link => (
                      <button key={link} onClick={() => setActiveModal(link)} className="text-sm text-gray-400 hover:text-purple-300 transition-colors hover:underline decoration-purple-500/30 underline-offset-4">{link}</button>
                  ))}
              </div>
              
              <div className="text-center pt-8 border-t border-white/5">
                  <div className="mb-6">
                    <p className="text-lg text-white font-medium flex flex-col sm:flex-row items-center justify-center gap-2">
                        <span>Powered by</span> 
                        <a href="https://github.com/hsinidev" target="_blank" rel="noopener noreferrer" className="font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400 hover:from-purple-300 hover:to-pink-300 transition-all">
                            HSINI MOHAMED
                        </a>
                    </p>
                  </div>
                  <p className="text-xs text-gray-600">&copy; {new Date().getFullYear()} Doodax. All rights reserved.</p>
              </div>
          </div>
      </footer>

      {/* --- MODALS --- */}

      <Modal isOpen={activeModal === "About"} onClose={() => setActiveModal(null)} title="About Doodax">
        <div className="prose prose-invert prose-purple max-w-none">
            <p className="text-lg lead text-gray-300">Doodax is a dedicated digital utility platform focused on delivering precise, algorithmic solutions for everyday information needs.</p>
            <p>Our US Federal Holiday Calendar was born from a simple frustration: the lack of a clean, fast, and privacy-respecting way to check holiday dates. Most sites are cluttered with ads or bury the information. We solve this by computing dates directly in your browser using the official US Code algorithms.</p>
            <h3 className="text-white">Our Mission</h3>
            <p>To organize essential public information and make it universally accessible and useful without compromising user privacy. We believe in tools that are fast, beautiful, and respectful.</p>
            <h3 className="text-white">The Developer</h3>
            <p>This project is engineered by <strong>Hsini Mohamed</strong>, a full-stack developer passionate about creating performant web experiences. The code is open-source and built on modern React technologies.</p>
        </div>
      </Modal>

      <Modal isOpen={activeModal === "Contact"} onClose={() => setActiveModal(null)} title="Contact Us">
         <div className="space-y-8">
            <p className="text-gray-300 text-lg">We value your feedback. For inquiries regarding partnerships, bug reports, or general questions, please reach out using the details below.</p>
            
            <div className="grid gap-4 md:grid-cols-2">
                <div className="bg-white/5 p-6 rounded-2xl border border-white/10 hover:border-purple-500/50 transition-colors group">
                    <h4 className="text-purple-400 font-bold uppercase text-xs tracking-wider mb-2 group-hover:text-purple-300">General Inquiries</h4>
                    <a href="mailto:hsini.web@gmail.com" className="text-xl md:text-2xl font-semibold text-white break-all">hsini.web@gmail.com</a>
                </div>
                <div className="bg-white/5 p-6 rounded-2xl border border-white/10 hover:border-purple-500/50 transition-colors group">
                    <h4 className="text-purple-400 font-bold uppercase text-xs tracking-wider mb-2 group-hover:text-purple-300">Official Website</h4>
                    <a href="https://doodax.com" target="_blank" rel="noreferrer" className="text-xl md:text-2xl font-semibold text-white hover:underline">doodax.com</a>
                </div>
            </div>

            <div className="bg-purple-900/20 p-6 rounded-2xl border border-purple-500/20">
                <p className="text-sm text-purple-200"><strong>Note:</strong> We aim to respond to all legitimate messages within 24-48 business hours.</p>
            </div>
         </div>
      </Modal>

      <Modal isOpen={activeModal === "Guide"} onClose={() => setActiveModal(null)} title="User Guide">
        <div className="prose prose-invert prose-purple max-w-none">
            <p className="text-lg text-gray-300">Welcome to the most accurate federal holiday calculator on the web.</p>
            <h3 className="text-white">How to Use the Calendar</h3>
            <ol className="space-y-2">
                <li><strong>Enter Year:</strong> Locate the large year input field at the top of the tool.</li>
                <li><strong>Type:</strong> Enter any 4-digit year (e.g., 2024, 2025, 1999). The tool supports years from 1870 to 2999.</li>
                <li><strong>Instant Results:</strong> The list immediately updates to reflect the federal holidays for that specific year.</li>
            </ol>
            <h3 className="text-white">Understanding the Data</h3>
            <ul className="space-y-2">
                <li><strong>Observed Dates:</strong> If a holiday falls on a Saturday, we display the preceding Friday. If on a Sunday, the following Monday. This reflects the actual day federal employees are off work (The "Weekend Rule").</li>
                <li><strong>Fixed vs. Floating:</strong> Some holidays are on fixed dates (like July 4th), while others float (like Labor Day, which is the 1st Monday in September).</li>
            </ul>
        </div>
      </Modal>

      <Modal isOpen={activeModal === "Privacy Policy"} onClose={() => setActiveModal(null)} title="Privacy Policy">
        <div className="prose prose-invert prose-sm max-w-none">
            <p><strong>Last Updated:</strong> January 2024</p>
            <p>At <strong>Doodax.com</strong>, accessible from https://doodax.com, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by Doodax and how we use it.</p>
            
            <h4 className="text-white mt-4">1. Information We Collect</h4>
            <p>We operate a minimal-data policy. This application runs client-side calculations. We do not collect personal identification information (PII) such as names, email addresses, or phone numbers via the calendar tool itself.</p>
            
            <h4 className="text-white mt-4">2. Log Files</h4>
            <p>Doodax follows a standard procedure of using log files. These files log visitors when they visit websites. All hosting companies do this as a part of hosting services' analytics. The information collected includes IP addresses, browser type, ISP, date/time stamp, and referring/exit pages.</p>

            <h4 className="text-white mt-4">3. Cookies and Web Beacons</h4>
            <p>Doodax does not use cookies for tracking user behavior across the web. We may use local storage to save user preferences (like theme settings) strictly on your device to improve your experience.</p>

            <h4 className="text-white mt-4">4. CCPA Privacy Rights (Do Not Sell My Personal Information)</h4>
            <p>Under the CCPA, among other rights, California consumers have the right to request that a business that collects a consumer's personal data disclose the categories and specific pieces of personal data that a business has collected about consumers.</p>

            <h4 className="text-white mt-4">5. Contact Information</h4>
            <p>If you have questions about this policy, please contact us at <strong>hsini.web@gmail.com</strong>.</p>
        </div>
      </Modal>

      <Modal isOpen={activeModal === "Terms of Service"} onClose={() => setActiveModal(null)} title="Terms of Service">
        <div className="prose prose-invert prose-sm max-w-none">
            <p><strong>Welcome to Doodax.com!</strong></p>
            <p>These terms and conditions outline the rules and regulations for the use of Doodax's Website, located at https://doodax.com.</p>
            
            <h4 className="text-white mt-4">1. Acceptance of Terms</h4>
            <p>By accessing this website we assume you accept these terms and conditions. Do not continue to use Doodax if you do not agree to take all of the terms and conditions stated on this page.</p>

            <h4 className="text-white mt-4">2. Intellectual Property Rights</h4>
            <p>Other than the content you own, under these Terms, Doodax and/or its licensors own all the intellectual property rights and materials contained in this Website.</p>

            <h4 className="text-white mt-4">3. Restrictions</h4>
            <p>You are specifically restricted from all of the following: publishing any Website material in any other media; selling, sublicensing and/or otherwise commercializing any Website material; publicly performing and/or showing any Website material; using this Website in any way that is or may be damaging to this Website.</p>

            <h4 className="text-white mt-4">4. Disclaimer</h4>
            <p>This Website is provided "as is," with all faults, and Doodax express no representations or warranties, of any kind related to this Website or the materials contained on this Website. The holiday data is calculated based on current US statutes (5 U.S.C. § 6103). While we strive for accuracy, Doodax is not liable for any errors.</p>
        </div>
      </Modal>

      <Modal isOpen={activeModal === "DMCA"} onClose={() => setActiveModal(null)} title="DMCA Policy">
        <div className="prose prose-invert prose-sm max-w-none">
            <p><strong>Digital Millennium Copyright Act Notice</strong></p>
            <p>Doodax respects the intellectual property rights of others and expects its users to do the same. In accordance with the Digital Millennium Copyright Act of 1998, the text of which may be found on the U.S. Copyright Office website at http://www.copyright.gov/legislation/dmca.pdf, Doodax will respond expeditiously to claims of copyright infringement committed using the Doodax service.</p>
            
            <p>If you are a copyright owner, or authorized on behalf of one, and you believe that the copyrighted work has been copied in a way that constitutes copyright infringement that is taking place through the Service, you must submit your notice in writing to <strong>hsini.web@gmail.com</strong> with the subject line: "Copyright Infringement".</p>
            
            <p>You must include in your notice a detailed description of the alleged Infringement.</p>
        </div>
      </Modal>
    </div>
  );
};

export default Layout;