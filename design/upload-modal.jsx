/* Upload modal — overlay on dimmed A+ gallery
   Two-pane modal: left drop/preview area, right form (메타 + 태그 + 캡션 + 공개 설정).
   Brand-defining moment: photo uploads to start the 90-day survival clock.
*/

const { useState: useStateUP, useEffect: useEffectUP, useRef: useRefUP } = React;

const UPLOAD_BREEDS = [
  '코리안숏헤어', '러시안블루', '먼치킨', '스코티시폴드',
  '페르시안', '메인쿤', '브리티시숏헤어', '노르웨이숲',
  '랙돌', '터키시앙고라', '봄베이', '믹스묘', '잘 모르겠어요',
];

const SUGGESTED_TAGS = ['#식빵자세', '#골골송', '#아기냥', '#창문냥', '#박스고양이', '#하품'];

function UploadModal() {
  const { CATS } = window.NM;
  const [breed, setBreed] = useStateUP('메인쿤');
  const [breedOpen, setBreedOpen] = useStateUP(false);
  const [tags, setTags] = useStateUP(['#아기냥', '#자연광']);
  const [tagInput, setTagInput] = useStateUP('');
  const [caption, setCaption] = useStateUP('');
  const [name, setName] = useStateUP('레오');
  const [visibility, setVisibility] = useStateUP('public');
  const [activeFile, setActiveFile] = useStateUP(0);

  useEffectUP(() => { window.lucide?.createIcons(); }, [breedOpen, breed, tags]);

  // Mock the staged photos as if user just dropped 3 images
  const staged = [CATS[7], CATS[4], CATS[17]];
  const current = staged[activeFile];

  const addTag = (t) => {
    if (!t.startsWith('#')) t = '#' + t;
    if (t.length < 2 || tags.includes(t)) return;
    setTags([...tags, t]);
    setTagInput('');
  };
  const removeTag = (t) => setTags(tags.filter(x => x !== t));

  return (
    <div className="up-root">
      {/* Blurred backdrop with hint of gallery underneath */}
      <div className="up-backdrop" aria-hidden="true">
        <div className="up-backdrop-grid">
          {CATS.slice(0, 9).map((c, i) => <img key={i} src={c.url_sm} alt="" />)}
        </div>
      </div>

      {/* Modal */}
      <div className="up-modal">
        {/* Header */}
        <header className="up-header">
          <div>
            <h2 className="up-title">사진 올리기</h2>
            <p className="up-subtitle">올리는 순간 <em>90일 카운트다운</em>이 시작됩니다. 50명의 마음을 받으면 영원히 남습니다.</p>
          </div>
          <button className="up-close" aria-label="닫기">
            <IcoX />
          </button>
        </header>

        <div className="up-body">
          {/* Left: image preview & file picker */}
          <section className="up-preview">
            <div className="up-dropzone">
              <img src={current.url_lg} alt="" className="up-preview-img" />
              <div className="up-preview-shade" />
              <button className="up-preview-replace">
                <i data-lucide="repeat-2"></i> 다른 사진으로 교체
              </button>
              <div className="up-preview-info">
                <div className="up-preview-name">IMG_2384.jpeg</div>
                <div className="up-preview-meta">3024 × 4032 · 2.8 MB</div>
              </div>
            </div>

            <div className="up-thumbs">
              {staged.map((c, i) => (
                <button
                  key={i}
                  className={`up-thumb ${activeFile === i ? 'is-on' : ''}`}
                  onClick={() => setActiveFile(i)}
                >
                  <img src={c.url_sm} alt="" />
                </button>
              ))}
              <button className="up-thumb up-thumb--add" aria-label="사진 추가">
                <i data-lucide="plus"></i>
              </button>
              <span className="up-thumb-count">3 / 10</span>
            </div>
          </section>

          {/* Right: form */}
          <section className="up-form nm-scroll">
            <div className="up-field">
              <label className="up-label">
                고양이 이름 <span className="up-label-opt">선택</span>
              </label>
              <input className="nm-input" placeholder="예: 레오, 토토, 보나..." value={name} onChange={e => setName(e.target.value)} />
            </div>

            <div className="up-field">
              <label className="up-label">
                품종 <em>*</em>
              </label>
              <div className="up-combo">
                <button className="up-combo-trigger" onClick={() => setBreedOpen(o => !o)}>
                  <span>{breed}</span>
                  <i data-lucide="chevron-down"></i>
                </button>
                {breedOpen && (
                  <div className="up-combo-menu">
                    {UPLOAD_BREEDS.map(b => (
                      <button
                        key={b}
                        className={`up-combo-opt ${breed === b ? 'is-on' : ''}`}
                        onClick={() => { setBreed(b); setBreedOpen(false); }}
                      >
                        {b}
                        {breed === b && <IcoCheck />}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="up-field">
              <label className="up-label">
                태그 <span className="up-label-opt">5개까지 추천</span>
              </label>
              <div className="up-tags-input">
                {tags.map(t => (
                  <span className="up-tag" key={t}>
                    {t}
                    <button onClick={() => removeTag(t)} aria-label={`${t} 제거`}>
                      <IcoX />
                    </button>
                  </span>
                ))}
                <input
                  className="up-tag-field"
                  placeholder="태그 입력 후 Enter"
                  value={tagInput}
                  onChange={e => setTagInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addTag(tagInput.trim()); } }}
                />
              </div>
              <div className="up-suggest">
                {SUGGESTED_TAGS.filter(t => !tags.includes(t)).slice(0, 5).map(t => (
                  <button key={t} className="up-suggest-chip" onClick={() => addTag(t)}>
                    <i data-lucide="plus" style={{width:10,height:10}}></i>{t}
                  </button>
                ))}
              </div>
            </div>

            <div className="up-field">
              <label className="up-label">
                캡션 <span className="up-label-opt">선택</span>
              </label>
              <textarea
                className="up-textarea"
                placeholder="이 사진의 순간을 짧게 남겨보세요"
                value={caption}
                onChange={e => setCaption(e.target.value)}
                maxLength={280}
                rows={3}
              />
              <div className="up-counter">{caption.length} / 280</div>
            </div>

            <div className="up-field">
              <label className="up-label">공개 범위</label>
              <div className="up-radio">
                {[
                  { id: 'public',    label: '전체 공개', sub: '갤러리에 노출됩니다', icon: 'globe' },
                  { id: 'followers', label: '팔로워만',  sub: '팔로워에게만 보입니다', icon: 'users' },
                  { id: 'private',   label: '나만 보기', sub: '저장만 됩니다', icon: 'lock' },
                ].map(opt => (
                  <button
                    key={opt.id}
                    className={`up-radio-opt ${visibility === opt.id ? 'is-on' : ''}`}
                    onClick={() => setVisibility(opt.id)}
                  >
                    <i data-lucide={opt.icon}></i>
                    <div className="up-radio-text">
                      <div className="up-radio-label">{opt.label}</div>
                      <div className="up-radio-sub">{opt.sub}</div>
                    </div>
                    <span className="up-radio-dot">{visibility === opt.id && <span />}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="up-notice">
              <div className="up-notice-icon"><i data-lucide="info"></i></div>
              <div className="up-notice-text">
                <strong>저작권 안내.</strong> 본인이 직접 촬영하거나 권한이 있는 사진만 올려주세요.
                반려동물이 학대받는 모습, 상업 광고는 게시할 수 없습니다.
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <footer className="up-footer">
          <div className="up-footer-left">
            <div className="up-clock">
              <span className="up-clock-dot" />
              <span className="up-clock-text">
                업로드 직후 <em>90일</em> 보관 · <em>좋아요 50</em>으로 영구 보관
              </span>
            </div>
          </div>
          <div className="up-footer-right">
            <button className="nm-btn nm-btn--ghost">취소</button>
            <button className="nm-btn nm-btn--outline">초안 저장</button>
            <button className="nm-btn nm-btn--primary up-submit">
              <i data-lucide="upload"></i>
              3장 올리기
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}

/* Empty-state variant (drag & drop only) — minimal first impression */
function UploadModalEmpty() {
  const { CATS } = window.NM;
  useEffectUP(() => { window.lucide?.createIcons(); }, []);
  return (
    <div className="up-root">
      <div className="up-backdrop" aria-hidden="true">
        <div className="up-backdrop-grid">
          {CATS.slice(0, 9).map((c, i) => <img key={i} src={c.url_sm} alt="" />)}
        </div>
      </div>
      <div className="up-modal up-modal--empty">
        <header className="up-header">
          <div>
            <h2 className="up-title">사진 올리기</h2>
            <p className="up-subtitle">올리는 순간 <em>90일 카운트다운</em>이 시작됩니다. 50명의 마음을 받으면 영원히 남습니다.</p>
          </div>
          <button className="up-close" aria-label="닫기"><IcoX /></button>
        </header>
        <div className="up-empty">
          <div className="up-empty-zone">
            <div className="up-empty-icon">
              <i data-lucide="image-up"></i>
            </div>
            <h3 className="up-empty-title">사진을 여기로 끌어다 놓으세요</h3>
            <p className="up-empty-sub">JPG · PNG · HEIC · 최대 10장 · 한 장당 20MB 이하</p>
            <div className="up-empty-actions">
              <button className="nm-btn nm-btn--primary">
                <i data-lucide="folder-open"></i> 파일에서 선택
              </button>
              <button className="nm-btn nm-btn--outline">
                <i data-lucide="image"></i> 갤러리에서 가져오기
              </button>
            </div>
          </div>
        </div>
        <footer className="up-footer">
          <div className="up-footer-left">
            <div className="up-clock">
              <span className="up-clock-dot" />
              <span className="up-clock-text">
                업로드 직후 <em>90일</em> 보관 · <em>좋아요 50</em>으로 영구 보관
              </span>
            </div>
          </div>
          <div className="up-footer-right">
            <button className="nm-btn nm-btn--ghost">취소</button>
          </div>
        </footer>
      </div>
    </div>
  );
}

window.UploadModal = UploadModal;
window.UploadModalEmpty = UploadModalEmpty;
