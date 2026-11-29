/* Variant C — Ambient Mosaic
   비대칭 bento. #61617E 글로우 + 글래스 패널. 가장 표현적.
   왼쪽 아이콘 레일 (collapsed) + 떠 있는 검색 + bento 그리드.
*/

const { useState: useStateC, useEffect: useEffectC } = React;

function VariantC() {
  const { CATS, BREEDS, POPULAR_TAGS } = window.NM;
  const [breed, setBreed] = useStateC('전체');
  const [active, setActive] = useStateC('gallery');
  const [likes, setLikes] = useStateC({ 0: true, 3: true, 7: true });

  useEffectC(() => { window.lucide?.createIcons(); });

  // Bento: 8 tiles arranged in asymmetric grid.
  // Picks favor strong portraits.
  const bento = [
    { c: CATS[1],  area: 'a', span: 'tall' },   // russian blue — tall left
    { c: CATS[7],  area: 'b', span: 'hero' },   // maine coon — big hero
    { c: CATS[5],  area: 'c', span: 'sq' },
    { c: CATS[17], area: 'd', span: 'sq' },
    { c: CATS[10], area: 'e', span: 'wide' },   // British SH — wide bottom
    { c: CATS[4],  area: 'f', span: 'sq' },
    { c: CATS[11], area: 'g', span: 'sq' },     // bombay
  ];
  const grid2 = CATS.slice(12, 22);

  const railItem = (id, icon, label) => (
    <button
      className={`vc-rail-btn ${active === id ? 'is-on' : ''}`}
      onClick={() => setActive(id)}
      aria-label={label}
      title={label}
    >
      <i data-lucide={icon}></i>
    </button>
  );

  return (
    <div className="vc-root">
      {/* glow bg */}
      <div className="vc-bg-glow" aria-hidden="true">
        <div className="vc-glow vc-glow-1" />
        <div className="vc-glow vc-glow-2" />
      </div>

      {/* ───── Icon rail ───── */}
      <aside className="vc-rail">
        <div className="vc-rail-logo">
          <span className="nm-logo-mark">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M5 4l3 5 4-2 4 2 3-5v9c0 4.5-3.5 8-7 8s-7-3.5-7-8V4z" fill="#F4F4F5" />
              <circle cx="9.5" cy="13" r="1.1" fill="#0A0A0B"/>
              <circle cx="14.5" cy="13" r="1.1" fill="#0A0A0B"/>
            </svg>
          </span>
        </div>

        <div className="vc-rail-group">
          {railItem('gallery', 'images', '갤러리')}
          {railItem('community', 'message-square-text', '커뮤니티')}
          {railItem('mine', 'heart', '내 컬렉션')}
          {railItem('bookmark', 'bookmark', '저장')}
        </div>

        <div className="vc-rail-group vc-rail-bottom">
          {railItem('notify', 'bell', '알림')}
          {railItem('settings', 'settings', '설정')}
          <div className="vc-rail-avatar">민</div>
        </div>
      </aside>

      {/* ───── Floating top bar ───── */}
      <header className="vc-topbar">
        <div className="vc-topbar-left">
          <h2 className="vc-page-title">갤러리</h2>
          <span className="vc-divider" />
          <span className="vc-page-meta">살아남은 사진 <em>2,841</em>장</span>
        </div>

        <div className="vc-search">
          <i data-lucide="search"></i>
          <input className="vc-search-input" placeholder="고양이·품종·태그 검색" />
          <span className="nm-kbd">⌘ K</span>
        </div>

        <div className="vc-topbar-right">
          <button className="nm-btn nm-btn--accent-soft nm-btn--sm">
            <i data-lucide="sparkles"></i>오늘의 추천
          </button>
          <button className="nm-btn nm-btn--primary nm-btn--sm">
            <i data-lucide="upload"></i>업로드
          </button>
        </div>
      </header>

      {/* ───── Content ───── */}
      <main className="vc-content nm-scroll">
        {/* Filter chip rail */}
        <div className="vc-chips nm-scroll">
          {BREEDS.map(([kr]) => (
            <button
              key={kr}
              className={`nm-chip ${breed === kr ? 'is-on' : ''}`}
              onClick={() => setBreed(kr)}
            >
              {kr}
            </button>
          ))}
          <span className="vc-chip-sep" />
          {POPULAR_TAGS.slice(0, 5).map(t => (
            <button key={t} className="nm-chip">{t}</button>
          ))}
        </div>

        {/* ─ Bento ─ */}
        <section className="vc-section">
          <div className="vc-section-head">
            <div>
              <div className="vc-eyebrow">
                <span className="vc-eyebrow-dot" /> 오늘의 큐레이션
              </div>
              <h3 className="vc-h3">밤사이 살아남은 일곱 장</h3>
            </div>
            <a className="vc-link-sm" href="#">전체 보기 <i data-lucide="arrow-up-right"></i></a>
          </div>

          <div className="vc-bento">
            {bento.map((b, i) => {
              const liked = likes[i];
              return (
                <div className={`cat-card vc-tile vc-tile--${b.span}`} key={i}>
                  <img src={b.span === 'hero' ? b.c.url_lg : b.c.url} alt={b.c.name} loading="lazy" />
                  <div className="vc-tile-shade" />
                  <div className="cc-overlay-top">
                    <span className="nm-chip nm-chip--micro">{b.c.breed}</span>
                    <button
                      className={`cc-like-btn ${liked ? 'is-liked' : ''}`}
                      onClick={(e) => { e.stopPropagation(); setLikes(p => ({ ...p, [i]: !p[i] })); }}
                    >
                      <HeartIcon filled={liked} />
                    </button>
                  </div>
                  <div className="cc-overlay-bottom">
                    <div className="cc-meta">
                      <div className={b.span === 'hero' ? 'vc-hero-title' : 'cc-meta-title'}>{b.c.name}</div>
                      <div className="cc-meta-sub">@{b.c.author}{b.span === 'hero' ? ` · ${b.c.breed_en}` : ''}</div>
                    </div>
                    <div className="cc-stats">
                      <span><HeartIcon /> {(b.c.likes + (liked ? 1 : 0)).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ─ Flow grid ─ */}
        <section className="vc-section">
          <div className="vc-section-head">
            <div>
              <div className="vc-eyebrow"><span className="vc-eyebrow-dot vc-dot-quiet" /> 최근 흐름</div>
              <h3 className="vc-h3">방금 올라온 사진</h3>
            </div>
            <div className="vc-sort">
              {['최신', '인기', '조회순'].map(s => (
                <button key={s} className={`vc-tab ${s === '최신' ? 'is-on' : ''}`}>{s}</button>
              ))}
            </div>
          </div>

          <div className="vc-flowgrid">
            {grid2.map((c, i) => {
              const k = i + 100;
              const liked = likes[k];
              return (
                <div className="cat-card vc-tile vc-flow-tile" key={k}>
                  <img src={c.url} alt={c.name} loading="lazy" />
                  <div className="vc-tile-shade" />
                  <div className="cc-overlay-top">
                    <span className="nm-chip nm-chip--micro">{c.breed}</span>
                  </div>
                  <div className="cc-overlay-bottom">
                    <div className="cc-meta">
                      <div className="cc-meta-title">{c.name}</div>
                    </div>
                    <button
                      className={`cc-like-btn ${liked ? 'is-liked' : ''}`}
                      onClick={() => setLikes(p => ({ ...p, [k]: !p[k] }))}
                    >
                      <HeartIcon filled={liked} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}

window.VariantC = VariantC;
