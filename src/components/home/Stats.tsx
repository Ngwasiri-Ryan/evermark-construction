"use client";

import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";

const stats = [
  { value: 100, label: "Projects Completed", suffix: "+" },
  { value: 15, label: "Years of Experience", suffix: "+" },
  { value: 98, label: "Client Satisfaction", suffix: "%" },
  { value: 50, label: "Skilled Professionals", suffix: "+" },
];

function AnimatedCounter({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const duration = 2000;

  useEffect(() => {
    let start = 0;
    const endValue = end;
    if (start === endValue) return;

    const incrementTime = (duration / endValue);
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === endValue) clearInterval(timer);
    }, incrementTime);

    return () => clearInterval(timer);
  }, [end]);

  return (
    <p className="text-4xl md:text-5xl lg:text-6xl font-bold font-headline text-accent">
      {count}{suffix}
    </p>
  );
}

export function Stats() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });

  return (
    <section ref={ref} className="py-16 lg:py-24 bg-primary text-primary-foreground">
      <div className="container max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              {inView ? <AnimatedCounter end={stat.value} suffix={stat.suffix} /> : 
                <p className="text-4xl md:text-5xl lg:text-6xl font-bold font-headline text-accent">0{stat.suffix}</p>
              }
              <p className="mt-2 text-base md:text-lg text-primary-foreground/80">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}