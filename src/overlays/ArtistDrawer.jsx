import { useShop } from '../context/ShopContext.jsx';
import { getProducts } from '../data/products.js';
import { formatPrice } from '../utils/format.js';
import Drawer from '../components/Drawer.jsx';
import Img from '../components/Img.jsx';
import { X, Plus } from '../components/Icons.jsx';

export default function ArtistDrawer() {
  const { artist, setArtist, addItem } = useShop();
  const pieces = artist ? getProducts(artist.pieces) : [];
  const close = () => setArtist(null);
  return (
    <Drawer open={!!artist} onClose={close} label="Artist">
      {artist && (
        <div className="flex h-full flex-col">
          <div className="relative">
            <Img src={artist.portrait} alt={artist.name} sizes="440px" className="h-[240px] w-full object-cover sm:h-[300px]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0908] via-[#0B0908]/30 to-transparent" />
            <button type="button" onClick={close} aria-label="Close artist" className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-black/40 text-[#F4EDE1]/80 ring-1 ring-white/15 backdrop-blur transition hover:text-[#FF9E1B]">
              <X className="h-5 w-5" />
            </button>
            <div className="absolute inset-x-0 bottom-0 p-5">
              <p className="label text-[9px] text-[#FF9E1B]">{artist.craft}</p>
              <h3 className="mt-1 font-display text-3xl font-extrabold uppercase leading-none text-[#F4EDE1]">{artist.name}</h3>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-5">
            <p className="text-[15px] leading-relaxed text-[#F4EDE1]/70">{artist.bio}</p>
            <p className="label mt-7 text-[9px] text-[#F4EDE1]/40">Their pieces</p>
            <ul className="mt-3 space-y-2.5">
              {pieces.map(p => (
                <li key={p.id} className="flex items-center gap-3 rounded-2xl bg-white/[0.03] p-2.5">
                  <Img src={p.image} alt={p.name} sizes="112px" className="h-16 w-14 shrink-0 rounded-xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-[15px] font-bold uppercase leading-tight text-[#F4EDE1]">{p.name}</p>
                    <p className="mt-0.5 text-[12px] text-[#FF9E1B]">{formatPrice(p.price)}</p>
                  </div>
                  <button type="button" onClick={() => addItem(p, { color: p.colors?.[0], size: p.sizes?.[0] })} aria-label={`Add ${p.name} to bolsa`} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#FF9E1B] text-[#0E0B0A] transition hover:shadow-[0_0_22px_rgba(255,158,27,0.7)]">
                    <Plus className="h-4 w-4" strokeWidth={2.6} />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </Drawer>
  );
}
