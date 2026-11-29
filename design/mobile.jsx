/* Mobile gallery (M1) and Mobile detail (M2)
   Rendered inside <IOSDevice dark={true} width={402} height={874}>.
   Top safe area (status bar): ~54px.
   Bottom safe area (home indicator): ~34px.
*/

const { useState: useStateMB, useEffect: useEffectMB } = React;

/* ───────── Shared icons ───────── */
function MIco({ name, size = 22 }) {
  return <i data-lucide={name} style={{ width: size, height: size, display: 'inline-flex' }}></i>;
}

/* ─────────────────────────────────────────────────────────────
   M1 — Mobile Gallery
   ───────────────────────────────────────────────────────────── */
function MobileGallery() {
  const { CATS, BREEDS } = window.NM;
  const [tab, setTab] = useStateMB('gallery');
  const [breed, setBreed] = useStateMB('전체');
  const [likes, setLikes] = useStateMB({ 'hero': true, 1: true, 4: true });

  useEffectMB(() => { window.lucide?.createIcons(); }, [breed, tab]);

  const heroCat = CATS[7]; // Maine Coon — Leo

  // 2-column masonry distribution
  const colL = [], colR = []; let hL = 0, hR = 0;
  CATS.slice(0, 12).forEach(c => {
    if (hL <= hR) { colL.push(c); hL += c.ratio; }
    else          { colR.push(c); hR += c.ratio; }
  });

  return (
    <div className="m-root">
      {/* ───── Top app bar ───── */}
      <div className="m-appbar">
        <div className="m-appbar-logo">
          <span className="nm-logo-mark" style={{ width: 24, height: 24 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M5 4l3 5 4-2 4 2 3-5v9c0 4.5-3.5 8-7 8s-7-3.5-7-8V4z" fill="#F4F4F5" />
              <circle cx="9.5" cy="13" r="1.1" fill="#0A0A0B"/>
              <circle cx="14.5" cy="13" r="1.1" fill="#0A0A0B"/>
            </svg>
          </span>
          <span className="nm-logo-name" style={{ fontSize: 17 }}>Nyang<em>munity</em></span>
        </div>
        <div className="m-appbar-right">
          <button className="m-icobtn" aria-label="검색"><MIco name="search" size={20} /></button>
          <button className="m-icobtn" aria-label="알림">
            <MIco name="bell" size={20} />
            <span className="m-icobtn-dot" />
          </button>
        </div>
      </div>

      {/* ───── Scroll body ───── */}
      <div className="m-scroll nm-scroll">

        {/* Curation hero */}
        <section className="m-curation">
          <div className="m-eyebrow">
            <span className="m-eyebrow-dot" />
            오늘의 큐레이션
          </div>
          <h1 className="m-h1">
            좋아요로 살아남은<br />오늘의 고양이.
          </h1>

          <div className="cat-card m-hero-card">
            <img src={heroCat.url_lg} alt={heroCat.name} />
            <div className="m-hero-shade" />
            <div className="cc-overlay-top">
              <span className="nm-chip nm-chip--micro m-hero-badge">
                <span className="ap-hero-badge-dot" />FEATURED · {heroCat.breed}
              </span>
              <button
                className={`cc-like-btn ${likes.hero ? 'is-liked' : ''}`}
                onClick={(e) => { e.stopPropagation(); setLikes(p => ({ ...p, hero: !p.hero })); }}
              >
                <HeartIcon filled={likes.hero} />
              </button>
            </div>
            <div className="m-hero-bottom">
              <div className="m-hero-title">{heroCat.name}</div>
              <div className="m-hero-stats">
                <span>@{heroCat.author}</span>
                <span className="m-hero-stat-dot">·</span>
                <span><HeartIcon /> {(heroCat.likes + (likes.hero ? 1 : 0)).toLocaleString()}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Stats strip */}
        <section className="m-stats">
          <div className="m-stat">
            <div className="m-stat-num">2,841</div>
            <div className="m-stat-lab">살아남은 사진</div>
          </div>
          <div className="m-stat-div" />
          <div className="m-stat">
            <div className="m-stat-num">147</div>
            <div className="m-stat-lab">오늘 합류</div>
          </div>
          <div className="m-stat-div" />
          <div className="m-stat">
            <div className="m-stat-num m-stat-num--accent"><span className="m-stat-mini">D-</span>43</div>
            <div className="m-stat-lab">위태로움</div>
          </div>
        </section>

        {/* Chips */}
        <div className="m-chips nm-scroll">
          {BREEDS.map(([kr]) => (
            <button key={kr}
              className={`nm-chip ${breed === kr ? 'is-on' : ''}`}
              onClick={() => setBreed(kr)}
            >{kr}</button>
          ))}
        </div>

        {/* Feed header */}
        <div className="m-feed-head">
          <h2 className="m-h2">전체 갤러리</h2>
          <button className="m-sort-btn">
            인기순 <MIco name="chevrons-up-down" size={14} />
          </button>
        </div>

        {/* 2-col masonry */}
        <div className="m-masonry">
          {[colL, colR].map((col, ci) => (
            <div className="m-col" key={ci}>
              {col.map((c, i) => {
                const k = `m-${ci}-${i}`;
                const liked = likes[k];
                return (
                  <div className="cat-card m-card" key={k} style={{ aspectRatio: `1 / ${c.ratio}` }}>
                    <img src={c.url} alt={c.name} loading="lazy" />
                    <div className="cc-overlay-top">
                      <span className="nm-chip nm-chip--micro">{c.breed}</span>
                      <button
                        className={`cc-like-btn ${liked ? 'is-liked' : ''}`}
                        onClick={() => setLikes(p => ({ ...p, [k]: !p[k] }))}
                      >
                        <HeartIcon filled={liked} />
                      </button>
                    </div>
                    <div className="cc-overlay-bottom m-card-bottom">
                      <div className="cc-meta-title">{c.name}</div>
                      <div className="cc-stats">
                        <span><HeartIcon /> {(c.likes + (liked ? 1 : 0)).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        <div className="m-loadmore">
          <button className="nm-btn nm-btn--outline nm-btn--sm">더 보기</button>
        </div>

        <div className="m-scroll-pad" />
      </div>

      {/* ───── Bottom nav ───── */}
      <nav className="m-tabbar">
        {[
          { id: 'gallery', icon: 'images', label: '갤러리' },
          { id: 'explore', icon: 'compass', label: '탐색' },
          { id: 'upload',  icon: 'plus',   label: '올리기', isFab: true },
          { id: 'chat',    icon: 'message-square-text', label: '커뮤니티' },
          { id: 'me',      icon: 'user',   label: '마이' },
        ].map(t => t.isFab ? (
          <button key={t.id} className={`m-tab m-tab--fab`} onClick={() => setTab(t.id)} aria-label={t.label}>
            <span className="m-fab"><MIco name={t.icon} size={22} /></span>
          </button>
        ) : (
          <button key={t.id} className={`m-tab ${tab === t.id ? 'is-on' : ''}`} onClick={() => setTab(t.id)}>
            <MIco name={t.icon} size={22} />
            <span>{t.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   M2 — Mobile Detail
   ───────────────────────────────────────────────────────────── */
function MobileDetail() {
  const { CATS } = window.NM;
  const cat = CATS[7];
  const [liked, setLiked] = useStateMB(true);
  const [bookmarked, setBookmarked] = useStateMB(false);
  const likeCount = cat.likes + (liked ? 1 : 0);

  useEffectMB(() => { window.lucide?.createIcons(); }, []);

  return (
    <div className="m-root m-root--detail">
      {/* Top floating bar over image */}
      <div className="m2-topbar">
        <button className="m2-glass" aria-label="뒤로"><MIco name="arrow-left" size={20} /></button>
        <div className="m2-counter">3 / 28</div>
        <div className="m2-topbar-right">
          <button className={`m2-glass ${bookmarked ? 'is-on' : ''}`} onClick={() => setBookmarked(v => !v)}>
            <IcoBookmark filled={bookmarked} />
          </button>
          <button className="m2-glass"><IcoShare /></button>
        </div>
      </div>

      {/* Image hero */}
      <div className="m2-image">
        <img src={cat.url_lg} alt={cat.name} />
      </div>

      {/* Sheet */}
      <div className="m2-sheet nm-scroll">
        <div className="m2-sheet-grab" />

        {/* Author */}
        <div className="m2-author">
          <div className="dd-author-avatar" style={{ width: 36, height: 36, fontSize: 14 }}>{AUTHOR.avatar}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="dd-author-name">{AUTHOR.name}</div>
            <div className="dd-author-handle">@{AUTHOR.handle} · 2일 전</div>
          </div>
          <button className="nm-btn nm-btn--accent-soft nm-btn--sm">팔로우</button>
        </div>

        {/* Title */}
        <div className="m2-titleblock">
          <span className="nm-chip nm-chip--sm m2-breed">{cat.breed}</span>
          <h1 className="m2-title">{cat.name}</h1>
          <p className="m2-caption">
            레오의 첫 생일. 오후 4시 창가에 비친 햇볕이 갈기를 통과하는 순간이 너무 예뻐서 한참을 바라봤다.
          </p>
        </div>

        {/* Survival */}
        <div className="m2-survival">
          <SurvivalBar likes={likeCount} threshold={50} />
        </div>

        {/* Action row (excluding like — that's a FAB) */}
        <div className="m2-actions">
          <button className="m2-action"><IcoChat /><span>댓글 {COMMENTS.length}</span></button>
          <button className="m2-action"><IcoShare /><span>공유</span></button>
          <button className={`m2-action ${bookmarked ? 'is-on' : ''}`} onClick={() => setBookmarked(v => !v)}>
            <IcoBookmark filled={bookmarked} /><span>저장</span>
          </button>
          <button className="m2-action m2-action--muted" aria-label="더보기"><IcoMore /></button>
        </div>

        {/* Tags */}
        <div className="m2-tags">
          {DETAIL_TAGS.map(t => <span className="dd-tag" key={t}>{t}</span>)}
        </div>

        <div className="m2-rule" />

        {/* Comments preview */}
        <div className="m2-comments">
          <div className="dd-comments-head" style={{ marginBottom: 12 }}>
            <h3 className="dd-comments-title">댓글 <span className="dd-comments-num">{COMMENTS.length}</span></h3>
            <button className="dd-sortlet is-on">인기 ↓</button>
          </div>
          {COMMENTS.slice(0, 2).map(c => <CommentItem key={c.id} c={c} />)}
          <button className="nm-btn nm-btn--ghost nm-btn--sm m2-more-cmts">
            댓글 28개 모두 보기
          </button>
        </div>

        {/* Similar */}
        <div className="m2-similar">
          <SimilarStrip />
        </div>

        <div className="m-scroll-pad" />
      </div>

      {/* Floating like button */}
      <button
        className={`m2-fab-like ${liked ? 'is-liked' : ''}`}
        onClick={() => setLiked(v => !v)}
      >
        <HeartIcon filled={liked} />
        <span>{likeCount.toLocaleString()}</span>
      </button>
    </div>
  );
}

window.MobileGallery = MobileGallery;
window.MobileDetail = MobileDetail;
