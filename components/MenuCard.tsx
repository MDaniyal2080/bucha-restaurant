import type { MenuItem } from '@/lib/site';
import { Flame } from 'lucide-react';

export default function MenuCard({ item }: { item: MenuItem }) {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-semibold text-lg">{item.name}</h3>
          <p className="text-white/75 mt-1 text-sm">{item.description}</p>
          {typeof item.spice === 'number' && (
            <div className="flex items-center gap-1 mt-2">
              {Array.from({ length: 3 }).map((_, i) => (
                <Flame key={i} className={`size-4 ${i < (item.spice ?? 0) ? 'text-gold-300' : 'text-white/30'}`} />
              ))}
            </div>
          )}
        </div>
        <div className="text-gold-300 font-semibold whitespace-nowrap">{item.price}</div>
      </div>
    </div>
  );
}
