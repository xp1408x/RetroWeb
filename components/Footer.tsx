import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary-800 text-text py-6 px-4 border-t-2 border-primary-500">
      <div className="container mx-auto text-center">
        <p className="text-sm md:text-base">&copy; {new Date().getFullYear()} Retro Streamers Hub. All rights reserved.</p>
        <p className="text-xs md:text-sm mt-2">
          Powered by <span className="text-accent-400">Nostalgia</span> and <span className="text-secondary-400">Gemini API</span>.
        </p>
      </div>
    </footer>
  );
};

export default Footer;