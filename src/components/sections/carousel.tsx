import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionValue, useTransform } from "motion/react";
import type { PanInfo } from "motion/react";
import type { JSX } from "react";

// replace icons with your own if needed
export interface CarouselItem {
  title: string;
  description?: string;
  courses?: string[];
  id?: number;
  company?: string;
  awarder?: string;
  degree?: string;
  start?: string;
  end?: string;
  date?: string;
  award_date?: string;
  date_update?: string;
  gpa?: number;
  skills?: string[];
  photo?: string;
  icon?: string;
  link?: string;
  bullet?: Array<String>;
  location?: string;
  minor?: string;
  photoPosition?: string;
  response?: string;
  pronouns?: string;
  sideText?: {
    header: string;
    text: string;
  }[];
  header?: string;
}

export interface CarouselProps {
  items?: CarouselItem[];
  baseWidth?: number;
  autoplay?: boolean;
  autoplayDelay?: number;
  pauseOnHover?: boolean;
  loop?: boolean;
  round?: boolean;
  onActiveIndexChange?: (index: number) => void;
}

const DRAG_BUFFER = 0;
const VELOCITY_THRESHOLD = 500;
const GAP = 16;
const SPRING_OPTIONS = { type: "spring" as const, stiffness: 300, damping: 30 };

interface CarouselItemProps {
  item: CarouselItem;
  index: number;
  itemWidth: number;
  round: boolean;
  trackItemOffset: number;
  x: any;
  transition: any;
}

function CarouselItem({
  item,
  index,
  itemWidth,
  round,
  trackItemOffset,
  x,
  transition,
}: CarouselItemProps) {
  const range = [
    -(index + 1) * trackItemOffset,
    -index * trackItemOffset,
    -(index - 1) * trackItemOffset,
  ];
  const outputRange = [90, 0, -90];
  const rotateY = useTransform(x, range, outputRange, { clamp: false });

  return (
    <motion.div
      key={`${item?.id ?? index}-${index}`}
      className={`relative shrink-0 flex flex-col ${
        round
          ? "items-center justify-center text-center bg-[#120F17] border-0"
          : "items-stretch bg-[#0B0B0F] border-2 border-[#FF007A] rounded-xl text-white"
      } overflow-x-hidden overflow-y-auto cursor-grab active:cursor-grabbing`}
      style={{
        width: itemWidth,
        height: round ? itemWidth : "100%",
        rotateY: rotateY,
        ...(round && { borderRadius: "50%" }),
      }}
      transition={transition}
    >
      <div className="flex h-full min-h-0 flex-col font-spaceG">
        <header className="border-b-2 border-[#FF007A] p-3 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="wrap-break-word text-xl font-black sm:text-2xl lg:text-3xl">
              {item.title}
            </h2>
            {item.company && (
              <span className="bg-[#00F0FF] px-2 py-1 text-xs font-bold text-black">
                {item.company}
              </span>
            )}
          </div>
        </header>

        {item.photo && (
          <img
            className="aspect-16/5 w-full object-cover"
            style={{ objectPosition: item.photoPosition ?? "center" }}
            src={item.photo}
            alt={`${item.title} preview`}
          />
        )}

        <div className="grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)_auto] gap-4 p-3 sm:p-4 md:grid-cols-[minmax(0,1fr)_12rem] md:grid-rows-1">
          <section className="min-h-0 min-w-0 overflow-y-auto">
            {item.response && (
              <div>
                <p className="font-bold uppercase tracking-wide text-[#00F0FF]">
                  RESPONSIBILITIES
                </p>
                <p className="text-sm leading-relaxed sm:text-base">
                  {item.response}
                </p>
              </div>
            )}
            {item.description && (
              <div>
                <p className="font-bold uppercase tracking-wide text-[#00F0FF]">
                  DESCRIPTION
                </p>
                <p className="text-sm leading-relaxed sm:text-base">
                  {item.description}
                </p>
              </div>
            )}
            {item.icon && (
              <div className="my-3 flex h-36 w-full items-center justify-center">
                <img
                  className="h-full w-full object-contain"
                  src={item.icon}
                  alt={`${item.title} badge`}
                />
              </div>
            )}
            {item.courses && (
              <div>
                <p className="mb-1 font-bold uppercase tracking-wide text-[#00F0FF]">
                  RELEVANT COURSES
                </p>
                <ul className="flex flex-wrap gap-1">
                  {item.courses.map((course) => (
                    <li
                      key={course}
                      className="border border-[#FF007A] px-2 py-1"
                    >
                      {course}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {item.bullet && (
              <div>
                <p className="font-bold uppercase tracking-wide text-[#00F0FF]">
                  {item.header}
                </p>
                <ul className="mt-0 list-disc space-y-1 pl-4 text-sm sm:text-base">
                  {item.bullet.map((bullet, bulletIndex) => (
                    <li key={bulletIndex} className="wrap-break-word">
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          <aside className="flex flex-col gap-3 border-t border-[#FF007A] pt-3 text-sm md:border-l md:border-t-0 md:pt-0 md:pl-4">
            {(item.date || item.date_update) && (
              <div>
                <p className="font-bold uppercase tracking-wide text-[#00F0FF]">
                  Timeline
                </p>
                {item.date && <p>{item.date}</p>}
                {item.date_update && <p>Updated: {item.date_update}</p>}
              </div>
            )}
            {item.sideText?.map((block, index) => (
              <div key={`${block.header}-${index}`}>
                <p className="font-bold uppercase tracking-wide text-[#00F0FF]">
                  {block.header}
                </p>
                <p>{block.text}</p>
              </div>
            ))}
            {item.location && (
              <div>
                <p className="font-bold uppercase tracking-wide text-[#00F0FF]">
                  LOCATION
                </p>
                <p>{item.location}</p>
              </div>
            )}
            {(item.start || item.end) && (
              <div>
                <p className="font-bold uppercase tracking-wide text-[#00F0FF]">
                  FROM
                </p>
                <p>
                  {item.start} {item.end && `- ${item.end}`}
                </p>
              </div>
            )}
            {item.award_date && (
              <div>
                <p className="font-bold uppercase tracking-wide text-[#00F0FF]">
                  AWARDER
                </p>
                <p>{item.awarder}</p>
              </div>
            )}
            {item.award_date && (
              <div>
                <p className="font-bold uppercase tracking-wide text-[#00F0FF]">
                  DATE AWARDED
                </p>
                <p>{item.award_date}</p>
              </div>
            )}
            {item.minor && (
              <div>
                <p className="font-bold uppercase tracking-wide text-[#00F0FF]">
                  MINOR
                </p>
                <p>{item.minor}</p>
              </div>
            )}
            {item.gpa && (
              <div>
                <p className="font-bold uppercase tracking-wide text-[#00F0FF]">
                  GPA
                </p>
                <p>{item.gpa}</p>
              </div>
            )}
            {item.skills && (
              <div>
                <p className="mb-1 font-bold uppercase tracking-wide text-[#00F0FF]">
                  Skills
                </p>
                <ul className="flex flex-wrap gap-1">
                  {item.skills.map((skill) => (
                    <li
                      key={skill}
                      className="border border-[#FF007A] px-2 py-1"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {item.link && (
              <a
                className="mt-auto w-fit bg-[#00F0FF] px-3 py-2 font-bold text-black"
                href={item.link}
              >
                View details
              </a>
            )}
          </aside>
        </div>
      </div>
    </motion.div>
  );
}

export default function Carousel({
  items = [],
  baseWidth = 300,
  autoplay = false,
  autoplayDelay = 3000,
  pauseOnHover = false,
  loop = false,
  round = false,
  onActiveIndexChange,
}: CarouselProps): JSX.Element {
  const containerPadding = 16;
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(baseWidth);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver(() => {
      setContainerWidth(
        Math.min(baseWidth, container.getBoundingClientRect().width),
      );
    });

    observer.observe(container);
    return () => observer.disconnect();
  }, [baseWidth]);

  const effectiveWidth = Math.min(baseWidth, containerWidth);
  const itemWidth = Math.max(0, effectiveWidth - containerPadding * 2);
  const trackItemOffset = itemWidth + GAP;
  const itemsForRender = useMemo(() => {
    if (!loop) return items;
    if (items.length === 0) return [];
    return [items[items.length - 1], ...items, items[0]];
  }, [items, loop]);

  const [position, setPosition] = useState<number>(loop ? 1 : 0);
  const x = useMotionValue(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isJumping, setIsJumping] = useState<boolean>(false);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  useEffect(() => {
    if (pauseOnHover && containerRef.current) {
      const container = containerRef.current;
      const handleMouseEnter = () => setIsHovered(true);
      const handleMouseLeave = () => setIsHovered(false);
      container.addEventListener("mouseenter", handleMouseEnter);
      container.addEventListener("mouseleave", handleMouseLeave);
      return () => {
        container.removeEventListener("mouseenter", handleMouseEnter);
        container.removeEventListener("mouseleave", handleMouseLeave);
      };
    }
  }, [pauseOnHover]);

  useEffect(() => {
    if (!autoplay || itemsForRender.length <= 1) return undefined;
    if (pauseOnHover && isHovered) return undefined;

    const timer = setInterval(() => {
      setPosition((prev) => Math.min(prev + 1, itemsForRender.length - 1));
    }, autoplayDelay);

    return () => clearInterval(timer);
  }, [autoplay, autoplayDelay, isHovered, pauseOnHover, itemsForRender.length]);

  useEffect(() => {
    const startingPosition = loop ? 1 : 0;
    setPosition(startingPosition);
    x.set(-startingPosition * trackItemOffset);
  }, [items.length, loop, trackItemOffset, x]);

  useEffect(() => {
    if (!loop && position > itemsForRender.length - 1) {
      setPosition(Math.max(0, itemsForRender.length - 1));
    }
  }, [itemsForRender.length, loop, position]);

  const effectiveTransition = isJumping ? { duration: 0 } : SPRING_OPTIONS;

  const handleAnimationStart = () => {
    setIsAnimating(true);
  };

  const handleAnimationComplete = () => {
    if (!loop || itemsForRender.length <= 1) {
      setIsAnimating(false);
      return;
    }
    const lastCloneIndex = itemsForRender.length - 1;

    if (position === lastCloneIndex) {
      setIsJumping(true);
      const target = 1;
      setPosition(target);
      x.set(-target * trackItemOffset);
      requestAnimationFrame(() => {
        setIsJumping(false);
        setIsAnimating(false);
      });
      return;
    }

    if (position === 0) {
      setIsJumping(true);
      const target = items.length;
      setPosition(target);
      x.set(-target * trackItemOffset);
      requestAnimationFrame(() => {
        setIsJumping(false);
        setIsAnimating(false);
      });
      return;
    }

    setIsAnimating(false);
  };

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ): void => {
    const { offset, velocity } = info;
    const direction =
      offset.x < -DRAG_BUFFER || velocity.x < -VELOCITY_THRESHOLD
        ? 1
        : offset.x > DRAG_BUFFER || velocity.x > VELOCITY_THRESHOLD
          ? -1
          : 0;

    if (direction === 0) return;

    setPosition((prev) => {
      const next = prev + direction;
      const max = itemsForRender.length - 1;
      return Math.max(0, Math.min(next, max));
    });
  };

  const dragProps = loop
    ? {}
    : {
        dragConstraints: {
          left: -trackItemOffset * Math.max(itemsForRender.length - 1, 0),
          right: 0,
        },
      };

  const activeIndex =
    items.length === 0
      ? 0
      : loop
        ? (position - 1 + items.length) % items.length
        : Math.min(position, items.length - 1);
  useEffect(() => {
    onActiveIndexChange?.(activeIndex);
  }, [activeIndex, onActiveIndexChange]);
  return (
    <div
      ref={containerRef}
      className={`relative flex h-full min-h-0 flex-col overflow-hidden p-4 font-spaceG ${
        round
          ? "rounded-full border border-white"
          : "rounded-3xl border border-[#222]"
      }`}
      style={{
        width: "100%",
        ...(round ? { height: `${effectiveWidth}px` } : { height: "auto" }),
        maxWidth: `${baseWidth}px`,
      }}
    >
      {items.length > 1 && (
        <div className="mb-4 flex w-full flex-nowrap gap-2">
          {items.map((item, index) => (
            <button
              key={`${item.id ?? index}-picker`}
              type="button"
              aria-pressed={activeIndex === index}
              onClick={() => setPosition(loop ? index + 1 : index)}
              className={`min-h-14 min-w-0 flex-1 basis-0 overflow-hidden border-2 bg-[#00F0FF] px-1 py-2 text-left sm:px-2 ${
                activeIndex === index ? "border-[#FF007A]" : "border-[#222]"
              }`}
            >
              <span className="block truncate text-[10px] uppercase sm:text-xs">
                {item.company ?? item.awarder ?? item.date_update}
              </span>
              <span className="block truncate text-xs font-bold sm:text-sm">
                {item.title}
              </span>
            </button>
          ))}
        </div>
      )}
      <motion.div
        className="flex min-h-0 flex-1"
        drag={isAnimating ? false : "x"}
        {...dragProps}
        style={{
          width: itemWidth,
          gap: `${GAP}px`,
          perspective: 1000,
          perspectiveOrigin: `${position * trackItemOffset + itemWidth / 2}px 50%`,
          x,
        }}
        onDragEnd={handleDragEnd}
        animate={{ x: -(position * trackItemOffset) }}
        transition={effectiveTransition}
        onAnimationStart={handleAnimationStart}
        onAnimationComplete={handleAnimationComplete}
      >
        {itemsForRender.map((item, index) => (
          <CarouselItem
            key={`${item?.id ?? index}-${index}`}
            item={item}
            index={index}
            itemWidth={itemWidth}
            round={round}
            trackItemOffset={trackItemOffset}
            x={x}
            transition={effectiveTransition}
          />
        ))}
      </motion.div>
      <div
        className={`flex w-full justify-center ${round ? "absolute z-20 bottom-12 left-1/2 -translate-x-1/2" : ""}`}
      >
        <div className="mt-4 flex w-37.5 justify-between px-8">
          {items.map((_, index) => (
            <motion.button
              type="button"
              key={index}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={activeIndex === index}
              className={`h-2 w-2 rounded-full cursor-pointer border-0 p-0 appearance-none transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                activeIndex === index
                  ? round
                    ? "bg-white"
                    : "bg-[#333333]"
                  : round
                    ? "bg-[#555]"
                    : "bg-[rgba(51,51,51,0.4)]"
              }`}
              animate={{
                scale: activeIndex === index ? 1.2 : 1,
              }}
              onClick={() => setPosition(loop ? index + 1 : index)}
              transition={{ duration: 0.15 }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
