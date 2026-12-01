import { forwardRef } from 'react';
import { imgSrc, imgSrcSet } from '../data/images.js';

/**
 * Responsive image wrapper — mirrors the reference site's image markup:
 *   <span class="inline-block {relative|absolute} ...className">
 *     <span class="block relative w-full h-full overflow-hidden"><img class="w-full h-full inset-0 absolute object-cover"/></span>
 *   </span>
 * `className` sizes/positions the wrapper. Images are self-hosted WebP with srcset.
 */
const Img = forwardRef(function Img(
  { src, alt = '', className = '', style, sizes = '(max-width: 640px) 100vw, 50vw', priority = false, eager = false, focalX, focalY },
  ref
) {
  const positioned = /(^|\s)(absolute|fixed)(\s|$)/.test(className);
  const objectPosition = typeof focalX === 'number' && typeof focalY === 'number' ? `${focalX * 100}% ${focalY * 100}%` : undefined;
  return (
    <span ref={ref} className={`inline-block ${positioned ? '' : 'relative '}${className}`} style={style}>
      <span className="block relative w-full h-full overflow-hidden">
        <img
          src={imgSrc(src)}
          srcSet={imgSrcSet(src)}
          sizes={sizes}
          alt={alt}
          aria-hidden={alt === '' ? 'true' : undefined}
          loading={priority || eager ? 'eager' : 'lazy'}
          fetchpriority={priority ? 'high' : undefined}
          decoding="async"
          className="w-full h-full inset-0 absolute object-cover"
          style={objectPosition ? { objectPosition } : undefined}
        />
      </span>
    </span>
  );
});

export default Img;
