/* Variant B1 — Community list (보수안)
   리스트형, A+ 사이드바 재활용. Linear/Issues 톤. */

const { useState: useStateB1, useEffect: useEffectB1, useMemo: useMemoB1 } = React;

function VariantB1() {
  const { CATS, BREEDS, POPULAR_TAGS, POSTS, POST_CATEGORIES, AUTHORS } = window.NM;
  const [collapsed, setCollapsed] = useStateB1(false);
  const [cat, setCat] = useStateB1('all');
  const [sort, setSort] = useStateB1('인기');
  const [liked, setLiked] = useStateB1({ 1: true, 4: true, 16: true });

  useEffectB1(() => { window.lucide?.createIcons(); }, [collapsed, cat, sort]);

  const filtered = useMemoB1(() => {
    let list = POSTS;
    if (cat !== 'all') list = list.filter(p => p.cat === cat);
    if (sort === '최신') list = [...list]; // dummy newest order
    if (sort === '인기') list = [...list].sort((a, b) => (b.likes + b.comments * 2) - (a.likes + a.comments * 2));
    if (sort === '댓글많은') list = [...list].sort((a, b) => b.comments - a.comments);
    return list;
  }, [cat, sort]);

  const pinned = POSTS.filter(p => p.pinned);
  const rest = filtered.filter(p => !p.pinned);

  const NavBtnB1 = ({ id, icon, label, badge, active }) => (
    <button
      className={`ap-side-item ${active ? 'is-active' : ''}`}
      title={collapsed ? label : undefined}
    >
      <i data-lucide={icon}></i>
      {!collapsed && <span className="ap-side-label">{label}</span>}
      {!collapsed && badge && <span className="ap-side-badge">{badge}</span>}
    </button>
  );

  return (
    <div className={`ap-root b1-root ${collapsed ? 'is-collapsed' : ''}`}>
      {/* ───── Sidebar (A+와 동일 구조, 활성 항목만 community로) ───── */}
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
          <i data-lucide="pen-line"></i>
          {!collapsed && <span>새 글 쓰기</span>}
        </button>

        <div className="ap-side-body nm-scroll">
          <div className="ap-side-group">
            <NavBtnB1 id="gallery"   icon="images"               label="갤러리" />
            <NavBtnB1 id="community" icon="message-square-text" label="커뮤니티" active />
            <NavBtnB1 id="mine"      icon="heart"                label="내 컬렉션" badge="24" />
            <NavBtnB1 id="bookmark"  icon="bookmark"             label="저장" />
          </div>

          {!collapsed && (
            <>
              <div className="ap-side-group">
                <div className="ap-side-grouplabel">카테고리</div>
                {POST_CATEGORIES.map(c => {
                  const count = c.id === 'all'
                    ? POSTS.length
                    : POSTS.filter(p => p.cat === c.id).length;
                  return (
                    <button
                      key={c.id}
                      className={`ap-side-item ap-side-item--sub b1-side-cat ${cat === c.id ? 'is-active' : ''}`}
                      onClick={() => setCat(c.id)}
                    >
                      <i data-lucide={c.icon}></i>
                      <span className="ap-side-label">{c.label}</span>
                      <span className="b1-side-count">{count}</span>
                    </button>
                  );
                })}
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
        <header className="ap-topbar">
          <div className="ap-topbar-left">
            <div className="ap-crumb">
              <span>커뮤니티</span>
              <i data-lucide="chevron-right"></i>
              <span className="ap-crumb-current">{POST_CATEGORIES.find(c => c.id === cat)?.label}</span>
            </div>
          </div>
          <div className="ap-topbar-center">
            <div className="nm-input-wrap">
              <i data-lucide="search"></i>
              <input className="nm-input" placeholder="제목·본문·작성자 검색" />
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

        <div className="ap-content nm-scroll">
          {/* Header band */}
          <section className="b1-header">
            <div className="b1-header-text">
              <div className="ap-eyebrow">
                <span className="ap-eyebrow-dot" />
                커뮤니티 · 같이 키우는 사람들
              </div>
              <h1 className="b1-h1">집사들이 쓰고, 집사들이 답해요.</h1>
              <p className="b1-h1-sub">
                자랑부터 건강 상담까지. 게시글에 좋아요를 누르면 비슷한 글이 더 자주 보입니다.
              </p>
            </div>
            <div className="b1-header-stat">
              <div className="b1-stat-row">
                <span className="b1-stat-num">128</span>
                <span className="b1-stat-label">오늘 새 글</span>
              </div>
              <div className="b1-stat-row">
                <span className="b1-stat-num">2.4k</span>
                <span className="b1-stat-label">이번 주 댓글</span>
              </div>
            </div>
          </section>

          {/* Toolbar: category tabs (mobile/secondary) + sort */}
          <section className="b1-toolbar">
            <div className="b1-tabs nm-scroll">
              {POST_CATEGORIES.map(c => (
                <button
                  key={c.id}
                  className={`b1-tab ${cat === c.id ? 'is-on' : ''}`}
                  onClick={() => setCat(c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <div className="b1-sort">
              <div className="ap-sort">
                {['인기', '최신', '댓글많은'].map(s => (
                  <button key={s} className={`ap-tab ${sort === s ? 'is-on' : ''}`} onClick={() => setSort(s)}>{s}</button>
                ))}
              </div>
              <button className="nm-btn nm-btn--accent-soft nm-btn--sm b1-write">
                <i data-lucide="pen-line"></i> 글쓰기
              </button>
            </div>
          </section>

          {/* List */}
          <section className="b1-list">
            {/* Pinned */}
            {cat === 'all' && pinned.length > 0 && (
              <>
                <div className="b1-section-label">
                  <i data-lucide="pin"></i> 고정된 글
                </div>
                {pinned.map(p => (
                  <PostRow key={p.id} post={p} liked={liked[p.id]} onLike={() => setLiked(s => ({ ...s, [p.id]: !s[p.id] }))} pinned />
                ))}
                <div className="b1-section-label">최근 글</div>
              </>
            )}

            {rest.map(p => (
              <PostRow key={p.id} post={p} liked={liked[p.id]} onLike={() => setLiked(s => ({ ...s, [p.id]: !s[p.id] }))} />
            ))}

            <div className="b1-loadmore">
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

function PostRow({ post, liked, onLike, pinned }) {
  const { AUTHORS } = window.NM;
  const a = AUTHORS[post.author];
  return (
    <article className={`b1-row ${pinned ? 'is-pinned' : ''} ${post.hot ? 'is-hot' : ''}`}>
      <div className="b1-row-lead">
        <Avatar handle={post.author} size={36} />
      </div>
      <div className="b1-row-body">
        <div className="b1-row-meta-top">
          <CatChip cat={post.cat} size="sm" />
          {pinned && (
            <span className="nm-pin" title="고정됨">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 17v5" /><path d="M9 10.76V6h6v4.76l3 4.24H6z" />
              </svg>
            </span>
          )}
          {post.hot && <span className="nm-hot">HOT</span>}
        </div>
        <h3 className="b1-row-title">{post.title}</h3>
        <p className="b1-row-excerpt">{post.body}</p>
        <div className="b1-row-meta-bottom">
          <PostMeta author={post.author} ago={post.ago} views={post.views} />
        </div>
      </div>
      {post.images && post.images.length > 0 && (
        <div className="b1-row-image">
          <ImageStack images={post.images} size={64} />
        </div>
      )}
      <div className="b1-row-stats">
        <PostStats likes={post.likes} comments={post.comments} liked={liked} onLike={onLike} size="md" />
      </div>
    </article>
  );
}

window.VariantB1 = VariantB1;
