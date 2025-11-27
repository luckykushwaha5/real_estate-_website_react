import React, { useEffect, useRef, useState } from "react";
import { CAROUSEL_ITEMS } from "../utils/constants";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "../styles/scrollzoomcarousel.css";

const ScrollZoomCarousel = () => {
  const sectionRef = useRef(null);
  const [progress, setProgress] = useState(0); // 0..1 zoom progress
  const [index, setIndex] = useState(0);       // current slide

  // --- scroll → zoom (unchanged behaviour) ---
  useEffect(() => {
    const onScroll = () => {
      const sec = sectionRef.current;
      if (!sec) return;

      const rect = sec.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = rect.height - vh;

      if (rect.top > 0) return setProgress(0);
      if (rect.bottom <= vh) return setProgress(1);

      const passed = Math.min(total, Math.max(0, -rect.top));
      setProgress(passed / total);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Visual tuning
  const START_MARGIN = 150;
  const SCALE_MIN = 0.90;
  const SCALE_MAX = 1.0;

  const margin = START_MARGIN * (1 - progress);
  const scale = SCALE_MIN + (SCALE_MAX - SCALE_MIN) * progress;

  // ===== DRAG / SWIPE =====
  const dragState = useRef({ active: false, startX: 0, deltaX: 0 });
  const DRAG_THRESHOLD = 60;

  const onPointerDown = (e) => {
    const x = "touches" in e ? e.touches[0].clientX : e.clientX;
    dragState.current = { active: true, startX: x, deltaX: 0 };
    document.body.classList.add("is-dragging");   // for cursor
    e.preventDefault?.(); // prevent image ghost drag
  };
  const onPointerMove = (e) => {
    if (!dragState.current.active) return;
    const x = "touches" in e ? e.touches[0].clientX : e.clientX;
    dragState.current.deltaX = x - dragState.current.startX;
  };
  const onPointerUp = () => {
    if (!dragState.current.active) return;
    const { deltaX } = dragState.current;
    dragState.current.active = false;
    document.body.classList.remove("is-dragging"); // restore cursor

    if (Math.abs(deltaX) > DRAG_THRESHOLD) {
      setIndex((i) =>
        deltaX < 0 ? (i + 1) % CAROUSEL_ITEMS.length : (i - 1 + CAROUSEL_ITEMS.length) % CAROUSEL_ITEMS.length
      );
    }
  };

  useEffect(() => {
    const move = (e) => onPointerMove(e);
    const up = () => onPointerUp();
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
    window.addEventListener("touchmove", move, { passive: false });
    window.addEventListener("touchend", up);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
      window.removeEventListener("touchmove", move);
      window.removeEventListener("touchend", up);
    };
  }, []);

  // ===== LINE BAR (click + drag scrub) =====
  const lineRef = useRef(null);
  const [scrubbing, setScrubbing] = useState(false);
  const [scrubIdx, setScrubIdx] = useState(index);

  const slides = CAROUSEL_ITEMS.length;
  const segmentPct = 100 / slides;

  const posToIndex = (clientX) => {
  const bar = lineRef.current;
  if (!bar) return index;
  const rect = bar.getBoundingClientRect();
  const x = Math.min(Math.max(clientX - rect.left, 0), rect.width);
  const ratio = x / rect.width;
  // const idx = Math.round(ratio * (slides - 1));  // <- replace this
  // return Math.max(0, Math.min(slides - 1, idx));

  // AFTER: divide the bar into equal segments
  const idx = Math.floor(ratio * slides); // 0..slides-1
  return Math.max(0, Math.min(slides - 1, idx));
};

  const onLinePointerDown = (e) => {
    e.preventDefault?.();
    setScrubbing(true);
    document.body.classList.add("is-dragging");
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    setScrubIdx(posToIndex(clientX));
  };
  const onLinePointerMove = (e) => {
    if (!scrubbing) return;
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    setScrubIdx(posToIndex(clientX));
  };
  const endScrub = () => {
    if (!scrubbing) return;
    setScrubbing(false);
    document.body.classList.remove("is-dragging");
    setIndex(scrubIdx);
  };

  useEffect(() => {
    const move = (e) => onLinePointerMove(e);
    const up = () => endScrub();
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
    window.addEventListener("touchmove", move, { passive: false });
    window.addEventListener("touchend", up);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
      window.removeEventListener("touchmove", move);
      window.removeEventListener("touchend", up);
    };
  }, [scrubbing, scrubIdx]);

  const activeIdx = scrubbing ? scrubIdx : index;
  const activeTranslate = `translateX(${activeIdx * segmentPct}%)`;

  const item = CAROUSEL_ITEMS[index];

  return (
    <section ref={sectionRef} className="sz-section">
      <div className="sz-sticky">
        <div className="sz-frame" style={{ margin: `${margin}px`, transform: `scale(${scale})` }}>
          {/* Drag overlay – sits below nav, above media */}
          <div
            className={`sz-drag-layer ${dragState.current.active ? "dragging" : ""}`}
            onMouseDown={onPointerDown}
            onTouchStart={onPointerDown}
          />
          {item.type === "video" ? (
            <video key={item.src} className="sz-media" src={item.src} muted loop playsInline autoPlay />
          ) : (
            <img key={item.src} className="sz-media" src={item.src} alt="" draggable={false} />
          )}

          {/* Bottom navigation line + arrows */}
          <div className="sz-nav-row">
            <div
              className="sz-line"
              ref={lineRef}
              onMouseDown={onLinePointerDown}
              onTouchStart={onLinePointerDown}
            >
              <div
  className="sz-line-segment"
  style={{
    width: `${segmentPct}%`,
  transform: activeTranslate,
   left: `${activeIdx * segmentPct}%`,
  }}
/>
            </div>

            <div className="sz-line-arrows">
              <button
                type="button"
                className="sz-line-arrow-btn"
                onClick={() => setIndex((i) => (i - 1 + slides) % slides)}
                aria-label="Previous"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                type="button"
                className="sz-line-arrow-btn"
                onClick={() => setIndex((i) => (i + 1) % slides)}
                aria-label="Next"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScrollZoomCarousel;
