/* D1 — Lightbox modal
   Overlay on top of (a dimmed) gallery. Left: big image, right: info+comments panel.
   1280x900 frame.
*/

const { useState: useStateD1, useEffect: useEffectD1 } = React;

function DetailD1() {
  const { CATS } = window.NM;
  const cat = CATS[7]; // Maine Coon — Leo
  const initialLikes = cat.likes;
  const [liked, setLiked] = useStateD1(true);
  const [bookmarked, setBookmarked] = useStateD1(false);
  const likeCount = initialLikes + (liked ? 1 : 0);

  useEffectD1(() => { window.lucide?.createIcons(); }, []);

  return (
    <div className="d1-root">
      {/* Faint blurred gallery underneath */}
      <div className="d1-backdrop" aria-hidden="true">
        <div className="d1-backdrop-grid">
          {CATS.slice(0, 12).map((c, i) => (
            <img key={i} src={c.url_sm} alt="" loading="lazy" />
          ))}
        </div>
      </div>

      {/* Top close affordance and nav */}
      <button className="d1-close" aria-label="닫기">
        <IcoX />
        <span>닫기 (Esc)</span>
      </button>
      <button className="d1-nav d1-nav--prev" aria-label="이전">
        <IcoArrow dir="left" />
      </button>
      <button className="d1-nav d1-nav--next" aria-label="다음">
        <IcoArrow dir="right" />
      </button>

      {/* Modal */}
      <div className="d1-modal">
        <div className="d1-image">
          <img src={cat.url_lg} alt={cat.name} />
          <div className="d1-image-foot">
            <span className="d1-counter">3 / 28</span>
          </div>
        </div>

        <aside className="d1-panel nm-scroll">
          <div className="d1-panel-head">
            <AuthorBlock />
          </div>

          <div className="d1-panel-section">
            <span className="nm-chip nm-chip--sm d1-breed-chip">{cat.breed}</span>
            <h1 className="d1-title">{cat.name}</h1>
            <div className="d1-meta">
              <span className="d1-meta-item"><HeartIcon /> {likeCount.toLocaleString()}</span>
              <span className="d1-meta-item"><IcoEye /> 12,438</span>
              <span className="d1-meta-item"><IcoChat /> {COMMENTS.length}</span>
              <span className="d1-meta-dot">·</span>
              <span className="d1-meta-time">2일 전</span>
            </div>
            <p className="d1-caption">
              레오의 첫 생일. 오후 4시 창가에 비친 햇볕이 갈기를 통과하는 순간이 너무 예뻐서
              한참을 바라봤다. 우리집 작은 사자.
            </p>
          </div>

          <div className="d1-panel-section">
            <SurvivalBar likes={likeCount} threshold={50} />
          </div>

          <div className="d1-panel-section">
            <ActionBar
              liked={liked} onLike={() => setLiked(v => !v)}
              bookmarked={bookmarked} onBookmark={() => setBookmarked(v => !v)}
              likeCount={likeCount}
            />
          </div>

          <div className="d1-panel-section">
            <DetailTags />
          </div>

          <div className="d1-panel-divider" />

          <div className="d1-panel-section">
            <CommentsThread commentCount={COMMENTS.length} />
          </div>

          <div className="d1-panel-divider" />

          <div className="d1-panel-section">
            <SimilarStrip />
          </div>
        </aside>
      </div>
    </div>
  );
}

window.DetailD1 = DetailD1;
