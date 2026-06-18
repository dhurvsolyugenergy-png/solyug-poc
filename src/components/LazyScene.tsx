"use client";

import React, { useState, useRef, useEffect } from "react";

interface LazySceneProps {
  children: React.ReactNode;
  className?: string;
  rootMargin?: string;
  placeholder?: React.ReactNode;
  persist?: boolean;
}

export default function LazyScene({
  children,
  className = "",
  rootMargin = "400px",
  placeholder = null,
  persist = false,
}: LazySceneProps) {
  const [inView, setInView] = useState(false);
  const [hasBeenVisible, setHasBeenVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isIntersecting = entry.isIntersecting;
        setInView(isIntersecting);
        if (isIntersecting) {
          setHasBeenVisible(true);
        }
      },
      {
        rootMargin,
      }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, [rootMargin]);

  const shouldRender = persist ? hasBeenVisible : inView;

  return (
    <div ref={containerRef} className={className}>
      {shouldRender ? children : placeholder}
    </div>
  );
}
