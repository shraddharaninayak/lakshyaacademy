import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Interactive accessible tab controller preserving the exact `.course-tabs-wrapper` markup and CSS.
 * Accepts an array of { id, label, content } where content is a React node.
 */
export default function CourseTabsSection({ tabs = [], ariaLabel = 'Course Information Tabs' }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const { hash } = useLocation();
  const wrapperRef = useRef(null);
  const btnRefs = useRef([]);

  // Sync tab selection if hash targets an ID inside one of the panes
  useEffect(() => {
    if (!hash || !wrapperRef.current) return;
    try {
      const target = wrapperRef.current.querySelector(hash);
      if (target) {
        const pane = target.closest('.course-tab-pane');
        if (pane && pane.id) {
          const foundIdx = tabs.findIndex((t) => t.id === pane.id);
          if (foundIdx !== -1) setActiveIndex(foundIdx);
        }
      }
    } catch {}
  }, [hash, tabs]);

  const handleSelect = (idx) => {
    setActiveIndex(idx);
    const btn = btnRefs.current[idx];
    if (btn && typeof btn.scrollIntoView === 'function') {
      try {
        btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      } catch {}
    }
  };

  const handleKeyDown = (e, idx) => {
    let targetIndex = null;
    if (e.key === 'ArrowRight') targetIndex = (idx + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') targetIndex = (idx - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') targetIndex = 0;
    else if (e.key === 'End') targetIndex = tabs.length - 1;

    if (targetIndex !== null) {
      e.preventDefault();
      handleSelect(targetIndex);
      if (btnRefs.current[targetIndex]) btnRefs.current[targetIndex].focus();
    }
  };

  return (
    <div className="course-tabs-wrapper" ref={wrapperRef}>
      <div className="course-tabs-bar" role="tablist" aria-label={ariaLabel}>
        {tabs.map((tab, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                btnRefs.current[idx] = el;
              }}
              type="button"
              className={`course-tab-btn${isActive ? ' is-active' : ''}`}
              role="tab"
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1}
              aria-controls={tab.id}
              onClick={() => handleSelect(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {tabs.map((tab, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={tab.id}
            id={tab.id}
            className={`course-tab-pane${isActive ? ' is-active' : ''}`}
            role="tabpanel"
            style={{ display: isActive ? 'block' : 'none' }}
          >
            {tab.content}
          </div>
        );
      })}
    </div>
  );
}
