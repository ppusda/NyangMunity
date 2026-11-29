/* D2 — Dedicated split page
   Left ~60%: image hero with breadcrumbs and prev/next floating chrome.
   Right ~40%: scrollable info+comments stack.
   Acts as a destination page, not an overlay.
*/

const { useState: useStateD2, useEffect: useEffectD2 } = React;

function DetailD2() {
  const { CATS } = window.NM;
  const cat = CATS[7];
  const [liked, setLiked] = useStateD2(true);
  const [bookmarked, setBookmarked] = useStateD2(false);
  const likeCount = cat.likes + (liked ? 1 : 0);

  useEffectD2(() => { window.lucide?.createIcons(); }, []);

  return (
    <div className="d2-root">
      {/* ───── Top bar (compact, full width) ───── */}
      <header className="d2-topbar">
        <div className="d2-topbar-left">
          <button className="nm-btn nm-btn--ghost nm-btn--sm">
            <IcoArrow dir="left" /> 갤러리로
          </button>
          <span className="d2-divider" />
          <div className="d2-crumb">
            <span>갤러리</span>
            <i data-lucide="chevron-right"></i>
            <span>{cat.breed}</span>
            <i data-lucide="chevron-right"></i>
            <span className="d2-crumb-current">{cat.name}</span>
          </div>
        </div>
        <div className="d2-topbar-right">
          <span className="d2-pos">3 / 28</span>
          <button className="nm-btn nm-btn--ghost nm-btn--icon" aria-label="이전"><IcoArrow dir="left" /></button>
          <button className="nm-btn nm-btn--ghost nm-btn--icon" aria-label="다음"><IcoArrow dir="right" /></button>
        </div>
      </header>

      {/* ───── Body grid ───── */}
      <div className="d2-body">

        {/* Left: image */}
        <section className="d2-image-col">
          <div className="d2-image-frame">
            <img src={cat.url_lg} alt={cat.name} />
          </div>

          <div className="d2-image-foot">
            <div className="d2-image-foot-left">
              <span className="nm-chip nm-chip--sm d2-breed">{cat.breed}</span>
              <span className="d2-stat"><HeartIcon /> {likeCount.toLocaleString()}</span>
              <span className="d2-stat"><IcoEye /> 12,438</span>
              <span className="d2-stat"><IcoChat /> {COMMENTS.length}</span>
            </div>
            <div className="d2-image-foot-right">
              <button className="nm-btn nm-btn--ghost nm-btn--sm"><IcoShare /> 공유</button>
              <button className="nm-btn nm-btn--ghost nm-btn--sm"><i data-lucide="maximize-2" style={{width:14,height:14}}></i> 원본</button>
            </div>
          </div>
        </section>

        {/* Right: info+comments */}
        <aside className="d2-info-col nm-scroll">
          {/* Author */}
          <section className="d2-section">
            <AuthorBlock />
          </section>

          {/* Title + caption */}
          <section className="d2-section d2-section--title">
            <h1 className="d2-title">{cat.name}</h1>
            <div className="d2-subtitle">
              <span className="d2-subtitle-en">Maine Coon · @{cat.author}</span>
              <span className="d2-subtitle-dot">·</span>
              <span className="d2-subtitle-time">2일 전 업로드</span>
            </div>
            <p className="d2-caption">
              레오의 첫 생일. 오후 4시 창가에 비친 햇볕이 갈기를 통과하는
              순간이 너무 예뻐서 한참을 바라봤다. 우리집 작은 사자.
            </p>
            <DetailTags />
          </section>

          {/* Survival */}
          <section className="d2-section">
            <SurvivalBar likes={likeCount} threshold={50} />
          </section>

          {/* Actions */}
          <section className="d2-section">
            <ActionBar
              liked={liked} onLike={() => setLiked(v => !v)}
              bookmarked={bookmarked} onBookmark={() => setBookmarked(v => !v)}
              likeCount={likeCount}
            />
          </section>

          <div className="d2-divider-rule" />

          {/* Comments */}
          <section className="d2-section">
            <CommentsThread commentCount={COMMENTS.length} />
          </section>

          <div className="d2-divider-rule" />

          {/* Similar */}
          <section className="d2-section">
            <SimilarStrip />
          </section>
        </aside>
      </div>
    </div>
  );
}

window.DetailD2 = DetailD2;
