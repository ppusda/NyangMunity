/* Variant A — Editorial Masonry
   shadcn 정석 적용. 좌측 사이드바 + 상단 바 + masonry 그리드.
   안전·확장성 높음. 데스크톱 1280×900.
*/

const { useState, useEffect, useMemo } = React;

function NmLogo({ size = 'md' }) {
  const big = size === 'lg';
  return (
    <a className="nm-logo" href="#">
      <span className="nm-logo-mark">
        <svg width={big ? 18 : 16} height={big ? 18 : 16} viewBox="0 0 24 24" fill="none">
          <path d="M5 4l3 5 4-2 4 2 3-5v9c0 4.5-3.5 8-7 8s-7-3.5-7-8V4z" fill="#F4F4F5" stroke="none"/>
          <circle cx="9.5" cy="13" r="1.1" fill="#0A0A0B"/>
          <circle cx="14.5" cy="13" r="1.1" fill="#0A0A0B"/>
          <path d="M11 16.5c.5.4 1.5.4 2 0" stroke="#0A0A0B" strokeWidth="1" strokeLinecap="round"/>
        </svg>
      </span>
      <span className="nm-logo-name">Nyang<em>munity</em></span>
    </a>
  );
}

function HeartIcon({ filled }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function VariantA() {
  const { CATS, BREEDS, POPULAR_TAGS } = window.NM;
  const [active, setActive] = useState('gallery');
  const [breed, setBreed] = useState('전체');
  const [sort, setSort] = useState('인기');
  const [likes, setLikes] = useState({ 1: true, 4: true, 10: true });

  useEffect(() => { window.lucide?.createIcons(); });

  // Distribute into 3 masonry columns greedily.
  const columns = useMemo(() => {
    const cols = [[], [], []];
    const heights = [0, 0, 0];
    CATS.slice(0, 18).forEach((c) => {
      let m = 0;
      for (let i = 1; i < 3; i++) if (heights[i] < heights[m]) m = i;
      cols[m].push(c);
      heights[m] += c.ratio;
    });
    return cols;
  }, [CATS]);

  const sidebarItem = (id, icon, label, badge) => (
    <button className={`a-side-item ${active === id ? 'is-active' : ''}`} onClick={() => setActive(id)}>
      <i data-lucide={icon}></i>
      <span>{label}</span>
      {badge && <span className="a-side-badge">{badge}</span>}
    </button>
  );

  return (
    <div className="va-root">
      {/* ───── Sidebar ───── */}
      <aside className="va-sidebar">
        <div className="va-side-head">
          <NmLogo />
        </div>

        <button className="nm-btn nm-btn--primary va-upload-btn">
          <i data-lucide="upload"></i>
          <span>사진 올리기</span>
        </button>

        <div className="va-side-body nm-scroll">
          <div className="va-side-group">
            {sidebarItem('gallery', 'images', '갤러리')}
            {sidebarItem('community', 'message-square-text', '커뮤니티')}
            {sidebarItem('mine', 'heart', '내 컬렉션', '24')}
            {sidebarItem('bookmark', 'bookmark', '저장')}
          </div>

          <div className="va-side-group">
            <div className="va-side-label">품종</div>
            {BREEDS.slice(1, 9).map(([kr]) => (
              <button
                key={kr}
                className={`a-side-item a-side-item--sub ${breed === kr ? 'is-active' : ''}`}
                onClick={() => setBreed(kr)}
              >
                <span className="va-dot" />
                <span>{kr}</span>
              </button>
            ))}
            <button className="a-side-item a-side-item--sub va-side-more">
              <i data-lucide="plus" style={{ width: 12, height: 12 }}></i>
              <span>더보기</span>
            </button>
          </div>

          <div className="va-side-group">
            <div className="va-side-label">인기 태그</div>
            <div className="va-side-tags">
              {POPULAR_TAGS.slice(0, 7).map(t => (
                <span key={t} className="va-side-tag">{t}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="va-side-foot">
          <div className="va-user">
            <div className="va-user-avatar">민</div>
            <div className="va-user-meta">
              <div className="va-user-name">민서</div>
              <div className="va-user-email">m@example.com</div>
            </div>
            <i data-lucide="chevrons-up-down"></i>
          </div>
        </div>
      </aside>

      {/* ───── Main ───── */}
      <main className="va-main">
        {/* Topbar */}
        <header className="va-topbar">
          <div className="va-topbar-left">
            <div className="va-crumb">
              <span>갤러리</span>
              <i data-lucide="chevron-right"></i>
              <span className="va-crumb-current">{breed}</span>
            </div>
          </div>
          <div className="va-topbar-center">
            <div className="nm-input-wrap">
              <i data-lucide="search"></i>
              <input className="nm-input" placeholder="고양이·품종·태그 검색" />
              <span className="nm-kbd">⌘ K</span>
            </div>
          </div>
          <div className="va-topbar-right">
            <button className="nm-btn nm-btn--ghost nm-btn--icon" aria-label="알림">
              <i data-lucide="bell"></i>
            </button>
            <button className="nm-btn nm-btn--ghost nm-btn--icon" aria-label="설정">
              <i data-lucide="settings"></i>
            </button>
            <div className="va-topbar-avatar">민</div>
          </div>
        </header>

        {/* Content */}
        <div className="va-content nm-scroll">
          <div className="va-page-head">
            <div>
              <h1 className="va-h1">갤러리</h1>
              <p className="va-h1-sub">살아남은 사진만 모이는 공간. 좋아요가 곧 큐레이션이 된다.</p>
            </div>
            <div className="va-sort">
              {['최신', '인기', '조회순'].map(s => (
                <button key={s} className={`va-tab ${sort === s ? 'is-on' : ''}`} onClick={() => setSort(s)}>{s}</button>
              ))}
            </div>
          </div>

          {/* Filter chip rail */}
          <div className="va-chips nm-scroll">
            {BREEDS.map(([kr]) => (
              <button
                key={kr}
                className={`nm-chip ${breed === kr ? 'is-on' : ''}`}
                onClick={() => setBreed(kr)}
              >
                {kr}
              </button>
            ))}
          </div>

          {/* Masonry */}
          <div className="va-masonry">
            {columns.map((col, ci) => (
              <div className="va-col" key={ci}>
                {col.map((c, i) => {
                  const idx = ci * 100 + i;
                  const liked = likes[idx];
                  const h = Math.round(c.ratio * 280);
                  return (
                    <div className="cat-card" key={idx} style={{ aspectRatio: `1 / ${c.ratio}` }}>
                      <img src={c.url} alt={c.name} loading="lazy" />
                      <div className="cc-overlay-top">
                        <span className="nm-chip nm-chip--micro">{c.breed}</span>
                        <button
                          className={`cc-like-btn ${liked ? 'is-liked' : ''}`}
                          onClick={(e) => { e.stopPropagation(); setLikes(p => ({ ...p, [idx]: !p[idx] })); }}
                          aria-label="좋아요"
                        >
                          <HeartIcon filled={liked} />
                        </button>
                      </div>
                      <div className="cc-overlay-bottom">
                        <div className="cc-meta">
                          <div className="cc-meta-title">{c.name}</div>
                          <div className="cc-meta-sub">@{c.author}</div>
                        </div>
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

          <div className="va-loadmore">
            <button className="nm-btn nm-btn--outline">더 보기</button>
          </div>
        </div>
      </main>
    </div>
  );
}

window.VariantA = VariantA;
