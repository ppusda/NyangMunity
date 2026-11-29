/* Variant A+ — Editorial Masonry, refined
   A 베이스 + 사이드바 접기/펴기 + 오늘의 큐레이션 hero 섹션 + 강한 헤드라인.
*/

const { useState: useStateAP, useEffect: useEffectAP, useMemo: useMemoAP } = React;

function VariantAPlus() {
  const { CATS, BREEDS, POPULAR_TAGS } = window.NM;
  const [collapsed, setCollapsed] = useStateAP(false);
  const [active, setActive] = useStateAP('gallery');
  const [breed, setBreed] = useStateAP('전체');
  const [sort, setSort] = useStateAP('인기');
  const [likes, setLikes] = useStateAP({ 'hero': true, 1: true, 4: true, 10: true });

  useEffectAP(() => { window.lucide?.createIcons(); }, [collapsed, breed, sort, active]);

  // Curation bento (C-style 7-tile asymmetric layout)
  const bento = [
    { c: CATS[1],  span: 'tall' },   // russian blue
    { c: CATS[7],  span: 'hero' },   // maine coon — big hero
    { c: CATS[5],  span: 'sq1' },
    { c: CATS[17], span: 'sq2' },
    { c: CATS[10], span: 'wide' },   // British SH
    { c: CATS[4],  span: 'sq3' },
    { c: CATS[11], span: 'sq4' },
  ];

  // Masonry distribution
  const columns = useMemoAP(() => {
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

  const NavBtn = ({ id, icon, label, badge }) => (
    <button
      className={`ap-side-item ${active === id ? 'is-active' : ''}`}
      onClick={() => setActive(id)}
      title={collapsed ? label : undefined}
    >
      <i data-lucide={icon}></i>
      {!collapsed && <span className="ap-side-label">{label}</span>}
      {!collapsed && badge && <span className="ap-side-badge">{badge}</span>}
    </button>
  );

  return (
    <div className={`ap-root ${collapsed ? 'is-collapsed' : ''}`}>
      {/* ───── Sidebar ───── */}
      <aside className="ap-sidebar">
        <div className="ap-side-head">
          {collapsed ? (
            <span className="nm-logo-mark" title="Nyangmunity">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M5 4l3 5 4-2 4 2 3-5v9c0 4.5-3.5 8-7 8s-7-3.5-7-8V4z" fill="#F4F4F5" />
                <circle cx="9.5" cy="13" r="1.1" fill="#0A0A0B"/>
                <circle cx="14.5" cy="13" r="1.1" fill="#0A0A0B"/>
              </svg>
            </span>
          ) : (
            <NmLogo />
          )}
          <button
            className="ap-collapse-btn"
            onClick={() => setCollapsed(!collapsed)}
            aria-label={collapsed ? '사이드바 펼치기' : '사이드바 접기'}
          >
            <i data-lucide={collapsed ? 'panel-left-open' : 'panel-left-close'}></i>
          </button>
        </div>

        <button className="nm-btn nm-btn--primary ap-upload">
          <i data-lucide="upload"></i>
          {!collapsed && <span>사진 올리기</span>}
        </button>

        <div className="ap-side-body nm-scroll">
          <div className="ap-side-group">
            <NavBtn id="gallery" icon="images" label="갤러리" />
            <NavBtn id="community" icon="message-square-text" label="커뮤니티" />
            <NavBtn id="mine" icon="heart" label="내 컬렉션" badge="24" />
            <NavBtn id="bookmark" icon="bookmark" label="저장" />
          </div>

          {!collapsed && (
            <>
              <div className="ap-side-group">
                <div className="ap-side-grouplabel">품종</div>
                {BREEDS.slice(1, 9).map(([kr]) => (
                  <button
                    key={kr}
                    className={`ap-side-item ap-side-item--sub ${breed === kr ? 'is-active' : ''}`}
                    onClick={() => setBreed(kr)}
                  >
                    <span className="ap-dot" />
                    <span className="ap-side-label">{kr}</span>
                  </button>
                ))}
                <button className="ap-side-item ap-side-item--sub ap-side-more">
                  <i data-lucide="plus" style={{ width: 12, height: 12 }}></i>
                  <span className="ap-side-label">더보기</span>
                </button>
              </div>

              <div className="ap-side-group">
                <div className="ap-side-grouplabel">인기 태그</div>
                <div className="ap-side-tags">
                  {POPULAR_TAGS.slice(0, 7).map(t => (
                    <span key={t} className="ap-side-tag">{t}</span>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        <div className="ap-side-foot">
          <div className="ap-user">
            <div className="ap-user-avatar">민</div>
            {!collapsed && (
              <>
                <div className="ap-user-meta">
                  <div className="ap-user-name">민서</div>
                  <div className="ap-user-email">m@example.com</div>
                </div>
                <i data-lucide="chevrons-up-down"></i>
              </>
            )}
          </div>
        </div>
      </aside>

      {/* ───── Main ───── */}
      <main className="ap-main">
        {/* Topbar */}
        <header className="ap-topbar">
          <div className="ap-topbar-left">
            <div className="ap-crumb">
              <span>갤러리</span>
              <i data-lucide="chevron-right"></i>
              <span className="ap-crumb-current">{breed}</span>
            </div>
          </div>
          <div className="ap-topbar-center">
            <div className="nm-input-wrap">
              <i data-lucide="search"></i>
              <input className="nm-input" placeholder="고양이·품종·태그 검색" />
              <span className="nm-kbd">⌘ K</span>
            </div>
          </div>
          <div className="ap-topbar-right">
            <button className="nm-btn nm-btn--ghost nm-btn--icon" aria-label="알림">
              <i data-lucide="bell"></i>
            </button>
            <button className="nm-btn nm-btn--ghost nm-btn--icon" aria-label="설정">
              <i data-lucide="settings"></i>
            </button>
            <div className="ap-topbar-avatar">민</div>
          </div>
        </header>

        {/* Content */}
        <div className="ap-content nm-scroll">

          {/* ─ Hero + curation ─ */}
          <section className="ap-curation">
            <div className="ap-curation-head">
              <div>
                <div className="ap-eyebrow">
                  <span className="ap-eyebrow-dot" />
                  오늘의 큐레이션 · 2026.05.20
                </div>
                <h1 className="ap-h1">
                  좋아요로 살아남은<br />
                  오늘의 고양이.
                </h1>
                <p className="ap-h1-sub">
                  좋아요 50을 넘기면 영원히 보관됩니다.<br />
                  그 아래는 90일 뒤 흩어집니다.
                </p>
              </div>
              <div className="ap-curation-stat">
                <div className="ap-stat-item">
                  <div className="ap-stat-num">2,841</div>
                  <div className="ap-stat-label">살아남은 사진</div>
                </div>
                <div className="ap-stat-divider" />
                <div className="ap-stat-item">
                  <div className="ap-stat-num">147</div>
                  <div className="ap-stat-label">오늘 합류</div>
                </div>
                <div className="ap-stat-divider" />
                <div className="ap-stat-item">
                  <div className="ap-stat-num"><span className="ap-stat-mini">D-</span>43</div>
                  <div className="ap-stat-label">가장 위태로운 사진</div>
                </div>
              </div>
            </div>

            <div className="ap-bento">
              {bento.map((b, i) => {
                const key = `bento-${i}`;
                const liked = likes[key];
                const isHero = b.span === 'hero';
                return (
                  <div className={`cat-card ap-tile ap-tile--${b.span}`} key={key}>
                    <img src={isHero ? b.c.url_lg : b.c.url} alt={b.c.name} loading="lazy" />
                    <div className="ap-tile-shade" />
                    <div className="cc-overlay-top">
                      {isHero ? (
                        <span className="nm-chip nm-chip--micro ap-hero-badge">
                          <span className="ap-hero-badge-dot" />
                          FEATURED · {b.c.breed}
                        </span>
                      ) : (
                        <span className="nm-chip nm-chip--micro">{b.c.breed}</span>
                      )}
                      <button
                        className={`cc-like-btn ${liked ? 'is-liked' : ''}`}
                        onClick={(e) => { e.stopPropagation(); setLikes(p => ({ ...p, [key]: !p[key] })); }}
                      >
                        <HeartIcon filled={liked} />
                      </button>
                    </div>
                    <div className="cc-overlay-bottom">
                      <div className="cc-meta">
                        <div className={isHero ? 'ap-hero-title' : 'cc-meta-title'}>{b.c.name}</div>
                        <div className="cc-meta-sub">
                          @{b.c.author}{isHero ? ` · ${b.c.breed_en}` : ''}
                        </div>
                      </div>
                      <div className="cc-stats">
                        <span><HeartIcon /> {(b.c.likes + (liked ? 1 : 0)).toLocaleString()}</span>
                        {isHero && <span><EyeIconAP /> 12.4k</span>}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ─ Recent feed ─ */}
          <section className="ap-feed">
            <div className="ap-feed-head">
              <div>
                <h2 className="ap-h2">전체 갤러리</h2>
                <p className="ap-h2-sub">방금 올라온 사진부터 시간순으로</p>
              </div>
              <div className="ap-sort">
                {['최신', '인기', '조회순'].map(s => (
                  <button key={s} className={`ap-tab ${sort === s ? 'is-on' : ''}`} onClick={() => setSort(s)}>{s}</button>
                ))}
              </div>
            </div>

            <div className="ap-chips nm-scroll">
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

            <div className="ap-masonry">
              {columns.map((col, ci) => (
                <div className="ap-col" key={ci}>
                  {col.map((c, i) => {
                    const idx = ci * 100 + i;
                    const liked = likes[idx];
                    return (
                      <div className="cat-card" key={idx} style={{ aspectRatio: `1 / ${c.ratio}` }}>
                        <img src={c.url} alt={c.name} loading="lazy" />
                        <div className="cc-overlay-top">
                          <span className="nm-chip nm-chip--micro">{c.breed}</span>
                          <button
                            className={`cc-like-btn ${liked ? 'is-liked' : ''}`}
                            onClick={(e) => { e.stopPropagation(); setLikes(p => ({ ...p, [idx]: !p[idx] })); }}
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

            <div className="ap-loadmore">
              <button className="nm-btn nm-btn--outline">
                <i data-lucide="rotate-cw"></i> 더 보기
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

function EyeIconAP() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

window.VariantAPlus = VariantAPlus;
