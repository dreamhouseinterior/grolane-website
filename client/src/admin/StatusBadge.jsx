// [text colour, background]. Fixed semantic colours so statuses stay distinct in any site palette.
export const STATUS_TONES = {
  New: ['#fbbf24', 'rgba(251,191,36,.14)'],
  Contacted: ['#7dd3fc', 'rgba(125,211,252,.14)'],
  Discussion: ['#c4b5fd', 'rgba(196,181,253,.14)'],
  'Requirement Gathering': ['#5eead4', 'rgba(94,234,212,.14)'],
  'Proposal Sent': ['#f9a8d4', 'rgba(249,168,212,.14)'],
  'Quotation Sent': ['#fb923c', 'rgba(251,146,60,.14)'],
  Negotiation: ['#f0abfc', 'rgba(240,171,252,.14)'],
  Converted: ['#86efac', 'rgba(134,239,172,.14)'],
  'On Hold': ['#d6d3d1', 'rgba(214,211,209,.14)'],
  Closed: ['#94a3b8', 'rgba(148,163,184,.14)'],
};

export const STATUS_LIST = Object.keys(STATUS_TONES);

export default function StatusBadge({ status }) {
  const [color, bg] = STATUS_TONES[status] || STATUS_TONES.Closed;
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold leading-none" style={{ color, background: bg }}>
      <i className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
      {status}
    </span>
  );
}

const QUOTE_TONES = {
  Draft: ['#94a3b8', 'rgba(148,163,184,.14)'],
  Sent: ['#fb923c', 'rgba(251,146,60,.14)'],
  Accepted: ['#86efac', 'rgba(134,239,172,.14)'],
  Declined: ['#fca5a5', 'rgba(252,165,165,.14)'],
  Withdrawn: ['#d6d3d1', 'rgba(214,211,209,.14)'],
};

export function QuoteBadge({ status }) {
  const [color, bg] = QUOTE_TONES[status] || QUOTE_TONES.Draft;
  return (
    <span className="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold leading-none" style={{ color, background: bg }}>{status}</span>
  );
}






// // [text colour, background]. Fixed semantic colours so statuses stay distinct in any site palette.
// export const STATUS_TONES = {
//   New: ['#fbbf24', 'rgba(251,191,36,.14)'],
//   Contacted: ['#7dd3fc', 'rgba(125,211,252,.14)'],
//   Discussion: ['#c4b5fd', 'rgba(196,181,253,.14)'],
//   'Requirement Gathering': ['#5eead4', 'rgba(94,234,212,.14)'],
//   'Proposal Sent': ['#f9a8d4', 'rgba(249,168,212,.14)'],
//   Converted: ['#86efac', 'rgba(134,239,172,.14)'],
//   Closed: ['#94a3b8', 'rgba(148,163,184,.14)'],
// };

// export const STATUS_LIST = Object.keys(STATUS_TONES);

// export default function StatusBadge({ status }) {
//   const [color, bg] = STATUS_TONES[status] || STATUS_TONES.Closed;
//   return (
//     <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold leading-none" style={{ color, background: bg }}>
//       <i className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
//       {status}
//     </span>
//   );
// }