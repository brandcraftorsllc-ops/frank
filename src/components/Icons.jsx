// Inline stroke icons (same geometry as the reference site's icon set).
const base = { xmlns: 'http://www.w3.org/2000/svg', width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round' };

function make(name, nodes) {
  const Icon = ({ className = '', strokeWidth = 2, ...rest }) => (
    <svg {...base} strokeWidth={strokeWidth} className={`lucide lucide-${name} ${className}`.trim()} aria-hidden="true" {...rest}>
      {nodes}
    </svg>
  );
  Icon.displayName = name;
  return Icon;
}

export const ArrowLeft = make('arrow-left', <><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></>);
export const ArrowRight = make('arrow-right', <><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></>);
export const Check = make('check', <path d="M20 6 9 17l-5-5" />);
export const Facebook = make('facebook', <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />);
export const Heart = make('heart', <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />);
export const Instagram = make('instagram', <><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></>);
export const Lock = make('lock', <><rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></>);
export const MapPin = make('map-pin', <><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></>);
export const Menu = make('menu', <><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></>);
export const Minus = make('minus', <path d="M5 12h14" />);
export const Plus = make('plus', <><path d="M5 12h14" /><path d="M12 5v14" /></>);
export const Search = make('search', <><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></>);
export const ShoppingBag = make('shopping-bag', <><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></>);
export const Trash2 = make('trash-2', <><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /><line x1="10" x2="10" y1="11" y2="17" /><line x1="14" x2="14" y1="11" y2="17" /></>);
export const X = make('x', <><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>);
