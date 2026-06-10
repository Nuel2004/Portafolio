import { useEffect, useRef, useState } from 'react';

export default function useInView(options = {}) {
  const { threshold = 0.15, triggerOnce = true, ...rest } = options;
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (triggerOnce) observer.unobserve(entry.target);
        } else if (!triggerOnce) {
          setInView(false);
        }
      },
      { threshold, ...rest }
    );

    observer.observe(element);

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [threshold, triggerOnce]);

  return [ref, inView];
}
