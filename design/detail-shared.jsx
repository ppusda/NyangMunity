/* Shared UI for image detail page variants (D1 modal & D2 split page).
   Both versions reuse: hero image, action bar (like/bookmark/share/report),
   survival progress, comments thread, tags, author header, similar gallery.
*/

const { useState: useStateDD, useEffect: useEffectDD } = React;

// ───────── Iconography (lightweight inline) ─────────
function IcoX()    { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>; }
function IcoArrow({ dir = 'left' }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{dir === 'left' ? <polyline points="15 18 9 12 15 6"/> : <polyline points="9 18 15 12 9 6"/>}</svg>;
}
function IcoChat() { return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>; }
function IcoEye()  { return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>; }
function IcoShare() { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>; }
function IcoBookmark({ filled }) { return <svg width="16" height="16" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>; }
function IcoFlag() { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>; }
function IcoMore() { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>; }
function IcoSend()  { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>; }
function IcoCheck()  { return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>; }
function IcoSparkle() { return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5z"/></svg>; }


// ───────── Mock comments (PRD-aligned KR) ─────────
const COMMENTS = [
  { id:1, name:'고양이러버', handle:'cat_lover_99', avatar:'고', t:'2시간', body:'아 너무 귀엽다... 메인쿤은 정말 듬직한 매력이 있어요. 오랜만에 본 좋은 사진!', likes:24 },
  { id:2, name:'골골송제조기', handle:'purr_master',  avatar:'골', t:'4시간', body:'우리집 메인쿤이랑 똑같이 생겼어요 ㅠㅠ 너무 그리워지네요', likes:12, replies:[
    { id:21, name:'레오집사', handle:'leo_lion', avatar:'레', t:'3시간', body:'무지개다리 건넌 친구 생각나서 저장했어요. 오래 살아남으면 좋겠다', likes:8 },
  ]},
  { id:3, name:'츄르순찰대', handle:'churu_patrol', avatar:'츄', t:'5시간', body:'사진 잘 찍으셨네요. 조도가 정말 좋아요. 어디서 찍으신거에요?', likes:6 },
  { id:4, name:'박스고양이', handle:'box_cat', avatar:'박', t:'6시간', body:'레오 이름 마음에 들어요. 진짜 사자같은 갈기네요 🦁 (이모지 한 번 죄송)', likes:4 },
];

// Author profile (for sidebar)
const AUTHOR = {
  name: '레오집사',
  handle: 'leo_lion',
  avatar: '레',
  cats: 3,
  followers: 1247,
  bio: '메인쿤 레오와 함께 살고 있어요. 자연광 위주로 담습니다.',
};

// Tags
const DETAIL_TAGS = ['#메인쿤', '#아기냥', '#자연광', '#오후4시', '#창가', '#골골송'];


// ───────── Sub-components ─────────

function SurvivalBar({ likes, threshold = 50 }) {
  const pct = Math.min(100, (likes / threshold) * 100);
  const survived = likes >= threshold;
  return (
    <div className="dd-survival">
      <div className="dd-survival-head">
        {survived ? (
          <>
            <span className="dd-survival-status dd-survival-status--saved">
              <IcoCheck /> 영구 보관됨
            </span>
            <span className="dd-survival-num">{likes.toLocaleString()} <em>likes</em></span>
          </>
        ) : (
          <>
            <span className="dd-survival-status">
              영구 보관까지 <em className="dd-need">{threshold - likes}</em>개
            </span>
            <span className="dd-survival-num">{likes} / {threshold}</span>
          </>
        )}
      </div>
      <div className="dd-survival-track">
        <div
          className={`dd-survival-fill ${survived ? 'is-survived' : ''}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      {!survived && (
        <div className="dd-survival-meta">
          <span className="dd-dday">D-43</span>
          <span>업로드 후 90일 — 좋아요 50 미만이면 사라집니다</span>
        </div>
      )}
    </div>
  );
}

function ActionBar({ liked, onLike, bookmarked, onBookmark, likeCount }) {
  return (
    <div className="dd-actions">
      <button
        className={`dd-action dd-action--like ${liked ? 'is-on' : ''}`}
        onClick={onLike}
      >
        <HeartIcon filled={liked} />
        <span>{liked ? '좋아요 취소' : '좋아요'}</span>
        <span className="dd-action-count">{likeCount.toLocaleString()}</span>
      </button>
      <button className={`dd-action ${bookmarked ? 'is-on' : ''}`} onClick={onBookmark}>
        <IcoBookmark filled={bookmarked} />
        <span>저장</span>
      </button>
      <button className="dd-action">
        <IcoShare />
        <span>공유</span>
      </button>
      <button className="dd-action dd-action--muted" aria-label="신고">
        <IcoFlag />
      </button>
      <button className="dd-action dd-action--muted" aria-label="더보기">
        <IcoMore />
      </button>
    </div>
  );
}

function AuthorBlock({ compact }) {
  return (
    <div className={`dd-author ${compact ? 'is-compact' : ''}`}>
      <div className="dd-author-avatar">{AUTHOR.avatar}</div>
      <div className="dd-author-meta">
        <div className="dd-author-name">{AUTHOR.name}</div>
        <div className="dd-author-handle">@{AUTHOR.handle}</div>
      </div>
      {!compact && (
        <div className="dd-author-stats">
          <div><b>{AUTHOR.cats}</b><span>고양이</span></div>
          <div><b>{AUTHOR.followers.toLocaleString()}</b><span>팔로워</span></div>
        </div>
      )}
      <button className="nm-btn nm-btn--accent-soft nm-btn--sm">
        팔로우
      </button>
    </div>
  );
}

function CommentItem({ c, depth = 0 }) {
  return (
    <div className={`dd-cmt ${depth ? 'is-reply' : ''}`}>
      <div className="dd-cmt-avatar">{c.avatar}</div>
      <div className="dd-cmt-body">
        <div className="dd-cmt-head">
          <span className="dd-cmt-name">{c.name}</span>
          <span className="dd-cmt-handle">@{c.handle}</span>
          <span className="dd-cmt-dot">·</span>
          <span className="dd-cmt-t">{c.t} 전</span>
        </div>
        <div className="dd-cmt-text">{c.body}</div>
        <div className="dd-cmt-actions">
          <button>
            <HeartIcon /> {c.likes}
          </button>
          <button>
            <IcoChat /> 답글
          </button>
          <button className="dd-cmt-action-muted">
            <IcoMore />
          </button>
        </div>
        {c.replies && c.replies.map(r => <CommentItem key={r.id} c={r} depth={depth + 1} />)}
      </div>
    </div>
  );
}

function CommentsThread({ commentCount }) {
  const [sortMode, setSortMode] = useStateDD('인기');
  return (
    <div className="dd-comments">
      <div className="dd-comments-head">
        <h3 className="dd-comments-title">댓글 <span className="dd-comments-num">{commentCount}</span></h3>
        <div className="dd-sortlets">
          {['인기', '최신'].map(s => (
            <button key={s} className={`dd-sortlet ${sortMode === s ? 'is-on' : ''}`} onClick={() => setSortMode(s)}>{s}</button>
          ))}
        </div>
      </div>
      <div className="dd-cmt-input-wrap">
        <div className="dd-cmt-avatar dd-cmt-mine">민</div>
        <div className="dd-cmt-input">
          <input className="nm-input dd-cmt-input-field" placeholder="댓글을 남겨보세요" />
          <button className="nm-btn nm-btn--primary nm-btn--sm dd-cmt-submit" aria-label="전송">
            <IcoSend />
          </button>
        </div>
      </div>
      <div className="dd-cmt-list">
        {COMMENTS.map(c => <CommentItem key={c.id} c={c} />)}
      </div>
      <button className="nm-btn nm-btn--ghost nm-btn--sm dd-more-cmts">
        댓글 더 보기
      </button>
    </div>
  );
}

function DetailTags() {
  return (
    <div className="dd-tags">
      {DETAIL_TAGS.map(t => <span className="dd-tag" key={t}>{t}</span>)}
    </div>
  );
}

function SimilarStrip() {
  const { CATS } = window.NM;
  const picks = [CATS[12], CATS[17], CATS[1], CATS[5], CATS[10]];
  return (
    <div className="dd-similar">
      <div className="dd-similar-head">
        <h3 className="dd-similar-title">
          <IcoSparkle />
          비슷한 고양이
        </h3>
        <a className="dd-similar-link" href="#">전체 보기</a>
      </div>
      <div className="dd-similar-grid">
        {picks.map((c, i) => (
          <div className="cat-card dd-similar-tile" key={i}>
            <img src={c.url_sm} alt={c.name} />
            <div className="dd-similar-likes"><HeartIcon /> {c.likes}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, {
  IcoX, IcoArrow, IcoChat, IcoEye, IcoShare, IcoBookmark, IcoFlag, IcoMore, IcoSend, IcoCheck, IcoSparkle,
  SurvivalBar, ActionBar, AuthorBlock, CommentsThread, DetailTags, SimilarStrip,
  AUTHOR,
});
