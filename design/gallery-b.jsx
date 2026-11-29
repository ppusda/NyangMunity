/* Variant B — Quiet Curator
   사이드바 없음. 매거진 톤. 중앙정렬 max 1200, Hero + 통일 그리드.
*/

const { useState: useStateB, useEffect: useEffectB, useMemo: useMemoB } = React;

function VariantB() {
  const { CATS, BREEDS } = window.NM;
  const [breed, setBreed] = useStateB('전체');
  const [sort, setSort] = useStateB('인기');
  const [likes, setLikes] = useStateB({ 'hero': true, 2: true, 5: true });
  const [view, setView] = useStateB('grid'); // grid | masonry

  useEffectB(() => { window.lucide?.createIcons(); });

  const hero = CATS[10]; // British SH 1842 likes — strong portrait
  const featured = [CATS[7], CATS[1], CATS[17]]; // maine coon, russian blue, scottish fold
  const recent = CATS.slice(0, 16);

  return (
    <div className="vb-root">
      {/* ───── Top Nav ───── */}
      <header className="vb-nav">
        <div className="vb-nav-inner">
          <div className="vb-nav-left">
            <NmLogo />
            <nav className="vb-nav-links">
              <a className="vb-link is-on" href="#">갤러리</a>
              <a className="vb-link" href="#">커뮤니티</a>
              <a className="vb-link" href="#">컬렉션</a>
              <a className="vb-link" href="#">소개</a>
            </nav>
          </div>
          <div className="vb-nav-right">
            <div className="nm-input-wrap vb-search">
              <i data-lucide="search"></i>
              <input className="nm-input" placeholder="검색" />
              <span className="nm-kbd">⌘ K</span>
            </div>
            <button className="nm-btn nm-btn--ghost nm-btn--sm">로그인</button>
            <button className="nm-btn nm-btn--primary nm-btn--sm">
              <i data-lucide="upload"></i>사진 올리기
            </button>
          </div>
        </div>
      </header>

      <div className="vb-scroll nm-scroll">
        {/* ───── Page header ───── */}
        <section className="vb-hero-band">
          <div className="vb-hero-band-inner">
            <div className="vb-eyebrow">
              <span className="vb-eyebrow-dot" />
              <span>오늘의 갤러리 · 2026.05.20</span>
            </div>
            <h1 className="vb-display">
              살아남은 사진만<br />
              여기 모인다.
            </h1>
            <p className="vb-display-sub">
              좋아요 50을 넘기면 영원히 보관되고, 그 아래는 90일 뒤 흩어진다.<br />
              남은 것이 곧 우리가 함께 고른 고양이다.
            </p>
          </div>
        </section>

        {/* ───── Featured row ───── */}
        <section className="vb-section">
          <div className="vb-section-head">
            <h2 className="vb-h2">이번 주 큐레이션</h2>
            <a className="vb-link-sm" href="#">전체 보기 <i data-lucide="arrow-right"></i></a>
          </div>

          <div className="vb-featured">
            <div className="cat-card vb-featured-hero">
              <img src={hero.url_lg} alt={hero.name} />
              <div className="cc-overlay-top">
                <span className="nm-chip nm-chip--micro">FEATURED · {hero.breed}</span>
                <button
                  className={`cc-like-btn ${likes.hero ? 'is-liked' : ''}`}
                  onClick={() => setLikes(p => ({ ...p, hero: !p.hero }))}
                >
                  <HeartIcon filled={likes.hero} />
                </button>
              </div>
              <div className="cc-overlay-bottom vb-hero-bottom">
                <div className="cc-meta">
                  <div className="vb-hero-title">{hero.name}</div>
                  <div className="cc-meta-sub">@{hero.author} · {hero.breed_en}</div>
                </div>
                <div className="cc-stats">
                  <span><HeartIcon /> {(hero.likes + (likes.hero ? 1 : 0)).toLocaleString()}</span>
                  <span><EyeIcon /> 12.4k</span>
                </div>
              </div>
            </div>

            <div className="vb-featured-side">
              {featured.map((c, i) => (
                <div className="cat-card vb-featured-small" key={i}>
                  <img src={c.url} alt={c.name} />
                  <div className="cc-overlay-top">
                    <span className="nm-chip nm-chip--micro">{c.breed}</span>
                  </div>
                  <div className="cc-overlay-bottom">
                    <div className="cc-meta">
                      <div className="cc-meta-title">{c.name}</div>
                    </div>
                    <div className="cc-stats">
                      <span><HeartIcon /> {c.likes}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ───── Recent grid ───── */}
        <section className="vb-section">
          <div className="vb-section-head vb-recent-head">
            <div>
              <h2 className="vb-h2">최근 사진</h2>
              <p className="vb-h2-sub">방금 올라온 1,284장</p>
            </div>
            <div className="vb-controls">
              <div className="vb-sort">
                {['최신', '인기', '조회순'].map(s => (
                  <button key={s} className={`vb-tab ${sort === s ? 'is-on' : ''}`} onClick={() => setSort(s)}>{s}</button>
                ))}
              </div>
              <div className="vb-viewtoggle">
                <button className={`vb-view ${view === 'grid' ? 'is-on' : ''}`} onClick={() => setView('grid')} aria-label="격자형"><i data-lucide="layout-grid"></i></button>
                <button className={`vb-view ${view === 'masonry' ? 'is-on' : ''}`} onClick={() => setView('masonry')} aria-label="masonry"><i data-lucide="rows-3"></i></button>
              </div>
            </div>
          </div>

          <div className="vb-chips nm-scroll">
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

          <div className="vb-grid">
            {recent.map((c, i) => {
              const liked = likes[i];
              return (
                <div className="cat-card vb-card" key={i}>
                  <div className="vb-card-img">
                    <img src={c.url} alt={c.name} loading="lazy" />
                    <span className="nm-chip nm-chip--micro vb-card-breed">{c.breed}</span>
                    <button
                      className={`cc-like-btn vb-card-like ${liked ? 'is-liked' : ''}`}
                      onClick={() => setLikes(p => ({ ...p, [i]: !p[i] }))}
                    >
                      <HeartIcon filled={liked} />
                    </button>
                  </div>
                  <div className="vb-card-foot">
                    <div className="vb-card-author">
                      <div className="vb-card-avatar">{c.author[0]}</div>
                      <div>
                        <div className="cc-meta-title">{c.name}</div>
                        <div className="cc-meta-sub">@{c.author}</div>
                      </div>
                    </div>
                    <div className="cc-stats vb-card-stats">
                      <span><HeartIcon /> {(c.likes + (liked ? 1 : 0)).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="vb-loadmore">
            <button className="nm-btn nm-btn--outline">
              <i data-lucide="rotate-cw"></i> 더 보기
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

function EyeIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

window.VariantB = VariantB;
