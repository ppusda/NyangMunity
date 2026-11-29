/* Community board — shared atoms & helpers
   Used across board-v1 (list), board-v2 (cards), post-detail, post-compose. */

const { useState: useStateBS, useEffect: useEffectBS, useMemo: useMemoBS } = React;

// ───────── Avatar ─────────
function Avatar({ handle, size = 28 }) {
  const { AUTHORS } = window.NM;
  const a = AUTHORS[handle];
  const initial = (a?.name || handle || '?').slice(0, 1);
  const [c1, c2] = a?.avatarColor || ['#5b5b78', '#2e2e3e'];
  return (
    <span
      className="nm-avatar"
      style={{
        width: size, height: size,
        background: `linear-gradient(135deg, ${c1}, ${c2})`,
        fontSize: Math.round(size * 0.42),
      }}
      title={a?.name || handle}
    >{initial}</span>
  );
}

// ───────── Category pill ─────────
const CAT_COLOR = {
  all:    { fg: 'var(--text-secondary)', bg: 'var(--bg-surface)' },
  free:   { fg: '#A5B4FC', bg: 'rgba(99,102,241,0.10)' },
  brag:   { fg: '#FCD34D', bg: 'rgba(245,158,11,0.10)' },
  ask:    { fg: '#9B9BC2', bg: 'rgba(122,122,154,0.14)' },
  health: { fg: '#86EFAC', bg: 'rgba(16,185,129,0.10)' },
  train:  { fg: '#F9A8D4', bg: 'rgba(236,72,153,0.10)' },
  gear:   { fg: '#7DD3FC', bg: 'rgba(14,165,233,0.10)' },
};

function CatChip({ cat, size = 'sm' }) {
  const { CAT_LABEL } = window.NM;
  const c = CAT_COLOR[cat] || CAT_COLOR.free;
  return (
    <span
      className={`nm-catchip nm-catchip--${size}`}
      style={{ color: c.fg, background: c.bg }}
    >{CAT_LABEL[cat] || cat}</span>
  );
}

// ───────── Post meta row ─────────
function PostMeta({ author, ago, views, dot = true, mono = false }) {
  const { AUTHORS } = window.NM;
  const a = AUTHORS[author];
  return (
    <div className="nm-postmeta">
      <span className="nm-postmeta-author">{a?.name || author}</span>
      {dot && <span className="nm-postmeta-dot">·</span>}
      <span className={mono ? 'nm-postmeta-mono' : ''}>{ago}</span>
      {views != null && (
        <>
          <span className="nm-postmeta-dot">·</span>
          <span className={mono ? 'nm-postmeta-mono' : ''}>조회 {views.toLocaleString()}</span>
        </>
      )}
    </div>
  );
}

// ───────── Stat row (likes + comments) ─────────
function PostStats({ likes, comments, liked, onLike, size = 'sm' }) {
  return (
    <div className={`nm-poststats nm-poststats--${size}`}>
      <button
        className={`nm-stat ${liked ? 'is-on' : ''}`}
        onClick={(e) => { e.stopPropagation(); e.preventDefault(); onLike?.(); }}
        aria-label="추천"
      >
        <ArrowUpIcon /> <span>{(likes + (liked ? 1 : 0)).toLocaleString()}</span>
      </button>
      <span className="nm-stat">
        <CommentIcon /> <span>{comments}</span>
      </span>
    </div>
  );
}

// ───────── Icons ─────────
function ArrowUpIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 19V5" />
      <path d="M5 12l7-7 7 7" />
    </svg>
  );
}
function CommentIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}
function HeartIconBS({ filled = false }) {
  return (
    <svg viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

// ───────── Image stack (for post lists) ─────────
function ImageStack({ images = [], size = 56 }) {
  if (!images.length) return null;
  const shown = images.slice(0, 3);
  return (
    <div className="nm-imgstack" style={{ '--s': `${size}px` }}>
      {shown.map((src, i) => (
        <div className="nm-imgstack-tile" key={i} style={{ zIndex: 10 - i }}>
          <img src={src} alt="" loading="lazy" />
          {i === 2 && images.length > 3 && (
            <span className="nm-imgstack-more">+{images.length - 3}</span>
          )}
        </div>
      ))}
    </div>
  );
}

window.BoardShared = {
  Avatar, CatChip, PostMeta, PostStats, ImageStack,
  ArrowUpIcon, CommentIcon, HeartIconBS, CAT_COLOR,
};
Object.assign(window, { BAvatar: Avatar, CatChip, PostMeta, PostStats, ImageStack });
