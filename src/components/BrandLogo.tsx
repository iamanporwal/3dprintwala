import { useState } from 'react';
import { motion } from 'framer-motion';
import { Box } from 'lucide-react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  theme?: 'light' | 'dark';
  onClick?: () => void;
}

/**
 * Displays the 3D Printwala logo.
 * Automatically renders /logo.png when placed in the public folder,
 * with an animated vector badge fallback adapted to light (D2C) or dark (B2B) theme.
 */
export function BrandLogo({
  size = 'md',
  showTagline = false,
  theme = 'light',
  onClick,
}: BrandLogoProps) {
  const [imgError, setImgError] = useState(false);

  const boxSize =
    size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';

  const isLight = theme === 'light';

  return (
    <a
      href="#top"
      onClick={onClick}
      className="group inline-flex items-center gap-3 focus:outline-none"
    >
      {!imgError ? (
        <img
          src="/logo.png"
          alt="3D Printwala"
          onError={() => setImgError(true)}
          className={`${boxSize} rounded-xl object-contain transition-transform duration-300 group-hover:scale-105`}
        />
      ) : (
        <motion.div
          whileHover={{ rotate: [0, -5, 5, 0], scale: 1.05 }}
          transition={{ duration: 0.4 }}
          className={`${boxSize} relative flex items-center justify-center rounded-xl bg-gradient-to-br from-[#FF5A1F] to-[#FF3D00] text-white shadow-md shadow-[#FF5A1F]/25`}
        >
          <Box className="h-5 w-5" strokeWidth={2.2} />
          <span
            className={`absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#6366F1] ring-2 ${
              isLight ? 'ring-[#FAF9F6]' : 'ring-[#07090E]'
            }`}
          />
        </motion.div>
      )}

      <div className="flex flex-col leading-none">
        <span
          className={`whitespace-nowrap font-display text-lg font-bold tracking-tight sm:text-xl ${
            isLight ? 'text-slate-900' : 'text-white'
          }`}
        >
          3D{' '}
          <span className="bg-gradient-to-r from-[#FF5A1F] via-[#F97316] to-[#6366F1] bg-clip-text text-transparent">
            Printwala
          </span>
        </span>
        {showTagline && (
          <span
            className={`mt-0.5 hidden whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.16em] sm:block ${
              isLight ? 'text-slate-500' : 'text-slate-400'
            }`}
          >
            {isLight ? 'Custom 3D Store' : 'B2B Print Farm'}
          </span>
        )}
      </div>
    </a>
  );
}
