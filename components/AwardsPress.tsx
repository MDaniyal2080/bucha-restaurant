import { AWARDS, PRESS } from '@/lib/site';

export default function AwardsPress() {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="card p-6">
        <h3 className="display-font text-2xl text-gold-200 mb-4">Awards</h3>
        <ul className="space-y-3">
          {AWARDS.map((a) => (
            <li key={a.title} className="flex items-start gap-4">
              <span className="inline-block size-2 mt-2 rounded-full bg-gold-400" />
              <div>
                <div className="font-semibold">{a.title} <span className="text-gold-300">{a.year}</span></div>
                <div className="text-white/75 text-sm">{a.organization}{a.note ? ` — ${a.note}` : ''}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="card p-6">
        <h3 className="display-font text-2xl text-gold-200 mb-4">Press</h3>
        <ul className="space-y-3">
          {PRESS.map((p) => (
            <li key={p.outlet} className="flex items-start gap-4">
              <span className="inline-block size-2 mt-2 rounded-full bg-gold-400" />
              <div>
                <a href={p.url} target="_blank" className="font-semibold text-gold-300 hover:underline">{p.headline}</a>
                <div className="text-white/75 text-sm">{p.outlet}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
