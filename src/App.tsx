import { useState } from "react";
import headshot from "./assets/photo_cmu.jpg";
import DecryptedText from "./components/ui/DecryptedText";
import PixelTransition from "./components/sections/PixelTransition.tsx";
import AnimatedContent from "./components/ui/AnimatedContent.tsx";
import PixelBlast from "./components/layout/PixelBlast.tsx";
import Carousel from "./components/sections/carousel.tsx";
import type { CarouselItem } from "./components/sections/carousel.tsx";
import "./App.css";
import {
  meta,
  projects,
  education,
  jobs,
  awards,
  socials,
  my_info,
} from "./data/portfolio.ts";
import { links } from "./data/navbar.ts";

const monthOrder = [
  "jan",
  "feb",
  "mar",
  "apr",
  "may",
  "jun",
  "jul",
  "aug",
  "sep",
  "oct",
  "nov",
  "dec",
];

const getProjectUpdateValue = (date: string) => {
  const [month, year] = date.split(" ");
  return (
    Number(year) * 12 + monthOrder.indexOf(month.slice(0, 3).toLowerCase())
  );
};

function App() {
  const navStyle = "text-font-nav font-spaceG hover:bg-[#00F0FF] px-4";
  const [activeContract, setContract] = useState("none");
  return (
    <>
      <nav className="navbar sticky top-0 z-50 flex flex-wrap justify-center bg-[#FF007A] text-center text-black min-w-50 px-1 py-1 md:block md:px-0 md:py-0">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setContract(link.contract)}
            className={navStyle}
          >
            {link.text}
          </a>
        ))}
      </nav>
      <section className="relative grid min-h-screen grid-cols-1 grid-rows-[auto_auto] content-end overflow-hidden bg-[#0B0B0F] pb-20 lg:grid-cols-6 lg:grid-rows-9 lg:content-center lg:pb-0">
        <div className="background pointer-events-none absolute inset-0 z-0 h-full w-full lg:inset-y-0 lg:left-0 lg:right-auto lg:w-5/6">
          <PixelBlast
            variant="triangle"
            pixelSize={4}
            color="#00F0FF"
            patternScale={4}
            patternDensity={2}
            pixelSizeJitter={1.3}
            enableRipples={false}
            rippleSpeed={0.4}
            rippleThickness={0.12}
            rippleIntensityScale={1.5}
            liquid={false}
            liquidStrength={0.12}
            liquidRadius={1.2}
            liquidWobbleSpeed={5}
            speed={0.5}
            edgeFade={0.25}
            transparent
          />
        </div>
        <div className="cover-page relative z-10 row-start-1 col-span-1 h-fit self-start justify-self-start bg-[#FF007A] text-left lg:col-start-6 lg:row-span-8 lg:h-auto lg:self-stretch lg:justify-self-stretch lg:text-center">
          <AnimatedContent
            distance={100}
            direction="horizontal"
            reverse={false}
            duration={0.8}
            ease="power3.out"
            initialOpacity={0}
            animateOpacity
            scale={1}
            threshold={0.1}
            delay={0}
          >
            <h1 className="whitespace-nowrap pl-2 text-2xl text-black font-spaceG sm:text-4xl lg:whitespace-normal lg:pl-5 lg:text-8xl lg:[writing-mode:vertical-rl]">
              WELCOME TO
              <br className="hidden lg:inline" /> MY PAGE!
            </h1>
          </AnimatedContent>
        </div>
        <div className="z-10 row-start-2 col-span-1 w-fit max-w-full bg-[#FF007A] text-left lg:col-span-4 lg:row-start-8 lg:w-auto">
          <AnimatedContent
            distance={100}
            direction="horizontal"
            reverse={false}
            duration={0.8}
            ease="power3.out"
            initialOpacity={0}
            animateOpacity
            scale={1}
            threshold={0.1}
            delay={0}
          >
            <h1 className="pl-2 text-4xl text-black font-spaceG sm:text-6xl lg:text-7xl">
              <DecryptedText
                text={meta.name}
                animateOn="view"
                clickMode="once"
                speed={50}
                maxIterations={20}
              />
            </h1>
          </AnimatedContent>
        </div>
      </section>
      <div className="bg-[#0B0B0F] w-full h-15"></div>
      <section className=" min-h-screen w-full bg-[#0B0B0F]" id="about-link">
        <div className="absolute z-0 opacity-70">
          <PixelBlast
            variant="triangle"
            pixelSize={4}
            color="#00F0FF"
            patternScale={2}
            patternDensity={0.25}
            pixelSizeJitter={1.3}
            enableRipples={false}
            rippleSpeed={0.4}
            rippleThickness={0.12}
            rippleIntensityScale={1.5}
            liquid={false}
            liquidStrength={0.12}
            liquidRadius={1.2}
            liquidWobbleSpeed={5}
            speed={0.5}
            edgeFade={0.25}
            transparent
          />
        </div>
        <main className="grid min-w-0 grid-cols-1 gap-5 px-4 lg:grid-cols-10 lg:grid-rows-6 lg:gap-0 lg:px-0">
          <h2 className="relative z-10 col-span-full w-fit max-w-full bg-[#FF007A] pl-2 text-4xl text-black font-spaceG sm:text-5xl lg:col-span-1 lg:min-w-77 lg:max-w-77 lg:max-h-15 lg:text-6xl lg:break-all">
            <DecryptedText
              text={"ABOUT ME"}
              animateOn="view"
              clickMode="once"
              speed={50}
              maxIterations={20}
            />
          </h2>
          <div className="relative z-10 min-w-0 w-full lg:col-span-6 lg:col-start-1 lg:row-span-4 lg:row-start-2">
            <AnimatedContent
              distance={100}
              direction="vertical"
              reverse={false}
              duration={0.8}
              ease="power3.out"
              initialOpacity={0}
              animateOpacity
              scale={1}
              threshold={0.1}
              delay={0.5}
            >
              <div className="min-w-0 w-full text-black bg-black h-85 ml-0 rounded-2xl border-2 border-[#FF007A] mt-0 overflow-hidden lg:ml-10 lg:mt-5">
                <Carousel
                  items={my_info.map(
                    (about): CarouselItem => ({
                      title: about.title,
                      bullet: about.bullet,
                    }),
                  )}
                  baseWidth={765}
                  autoplay
                  autoplayDelay={5000}
                  pauseOnHover
                  loop
                  round={false}
                />
              </div>
            </AnimatedContent>
          </div>
          <div className="image relative z-10 min-w-0 w-full lg:col-span-3 lg:col-start-8 lg:row-span-4 lg:row-start-2">
            <AnimatedContent
              distance={100}
              direction="vertical"
              reverse={false}
              duration={0.8}
              ease="power3.out"
              initialOpacity={0}
              animateOpacity
              scale={1}
              threshold={0.1}
              delay={1}
            >
              <div>
                <img
                  className="mx-auto aspect-8/11 h-auto w-full max-w-80 rounded-2xl border-2 border-[#FF007A] object-cover lg:mx-0 lg:h-110 lg:w-80"
                  src={headshot}
                />
              </div>
            </AnimatedContent>
          </div>
        </main>
      </section>
      <div className="bg-[#0B0B0F] w-full h-10"></div>
      <section
        className="contract-cards min-h-screen w-full bg-[#0B0B0F]"
        id="contract-nav"
      >
        <div className="absolute z-0 opacity-70">
          <PixelBlast
            variant="triangle"
            pixelSize={4}
            color="#00F0FF"
            patternScale={2}
            patternDensity={1}
            pixelSizeJitter={1.3}
            enableRipples={false}
            rippleSpeed={0.4}
            rippleThickness={0.12}
            rippleIntensityScale={1.5}
            liquid={false}
            liquidStrength={0.12}
            liquidRadius={1.2}
            liquidWobbleSpeed={5}
            speed={0.5}
            edgeFade={0.25}
            transparent
          />
        </div>
        {/*   <AnimatedContent
        distance={100}
        direction="vertical"
        reverse={false}
        duration={0.8}
        ease="power3.out"
        initialOpacity={0}
        animateOpacity
        scale={1}
        threshold={0.1}
        delay={0}
      ></AnimatedContent> */}
        <h1 className="text-black text-6xl font-spaceG text-wrap min-w-97 max-w-97 break-all relative z-10 bg-[#FF007A] mb-5 pl-2">
          <DecryptedText
            text={"EXPERIENCES"}
            animateOn="view"
            clickMode="once"
            speed={50}
            maxIterations={20}
          />
        </h1>
        <main className="grid min-w-0 grid-cols-2 gap-3 bg-black px-3 sm:gap-5 sm:px-4 lg:grid-cols-4 lg:grid-rows-2 lg:pr-5 lg:pl-0">
          <div className="min-w-0">
            <AnimatedContent
              distance={100}
              direction="vertical"
              reverse={false}
              duration={0.8}
              ease="power3.out"
              initialOpacity={0}
              animateOpacity
              scale={1}
              threshold={0.1}
              delay={1}
            >
              <PixelTransition
                firstContent={
                  <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-black text-white">
                    <div className="relative z-10 flex justify-between px-3 py-2 text-[10px] font-bold uppercase tracking-widest">
                      <span>Contract // 01</span>
                      <span
                        className={
                          activeContract === "education"
                            ? "font-black text-[#00FF85]"
                            : "text-[#FF007A]"
                        }
                      >
                        {activeContract === "education"
                          ? "Active"
                          : "Not Active"}
                      </span>
                    </div>
                    <div className="relative isolate overflow-hidden border-y-2 border-[#FF007A] bg-[#00F0FF] px-2 py-4 text-center text-black">
                      <div
                        aria-hidden="true"
                        className="contract-pixel-bg pointer-events-none absolute inset-0 z-0 opacity-60"
                      />
                      <div className="relative z-10">
                        <p className="text-xs font-bold uppercase tracking-widest">
                          //EXPERIENCE TYPE//
                        </p>
                        <h2 className="text-xl font-black uppercase sm:text-2xl">
                          Education
                        </h2>
                        <p className="mt-1 text-[10px] font-bold uppercase tracking-wide">
                          Select contract to view
                        </p>
                      </div>
                    </div>
                    <div className="relative z-10 flex justify-between px-3 py-2 text-[10px] uppercase tracking-widest">
                      <span>File status: sealed</span>
                      <span>Open →</span>
                    </div>
                  </div>
                }
                secondContent={
                  <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-black text-white">
                    <div className="relative z-10 flex justify-between px-3 py-2 text-[10px] font-bold uppercase tracking-widest">
                      <span>Contract // 01</span>
                      <span
                        className={
                          activeContract === "education"
                            ? "font-black text-[#00FF85]"
                            : "text-[#FF007A]"
                        }
                      >
                        {activeContract === "education"
                          ? "Active"
                          : "Not Active"}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        setContract("education");
                      }}
                      className="relative isolate flex h-25 w-full shrink-0 items-center justify-between overflow-hidden border-y-2 border-[#FF007A] bg-[#FF007A] px-3 text-left text-sm font-black uppercase tracking-wider text-black focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-white sm:text-base"
                    >
                      <span className="relative z-10">
                        Open Education Contract
                      </span>
                      <span
                        aria-hidden="true"
                        className="relative z-10 text-2xl"
                      >
                        →
                      </span>
                    </button>

                    <div className="relative z-10 flex justify-between px-3 py-2 text-[10px] uppercase tracking-widest">
                      <span>Access granted</span>
                      <span>Select →</span>
                    </div>
                  </div>
                }
                gridSize={20}
                pixelColor="#FF007A"
                once={false}
                animationStepDuration={0.4}
                className="custom-pixel-card"
              />
            </AnimatedContent>
          </div>
          <div>
            <AnimatedContent
              distance={100}
              direction="vertical"
              reverse={false}
              duration={0.8}
              ease="power3.out"
              initialOpacity={0}
              animateOpacity
              scale={1}
              threshold={0.1}
              delay={1}
            >
              <PixelTransition
                firstContent={
                  <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-black text-white">
                    <div className="relative z-10 flex justify-between px-3 py-2 text-[10px] font-bold uppercase tracking-widest">
                      <span>Contract // 02</span>
                      <span
                        className={
                          activeContract === "jobex"
                            ? "font-black text-[#00FF85]"
                            : "text-[#FF007A]"
                        }
                      >
                        {activeContract === "jobex" ? "Active" : "Not Active"}
                      </span>
                    </div>
                    <div className="relative isolate overflow-hidden border-y-2 border-[#FF007A] bg-[#00F0FF] px-2 py-4 text-center text-black">
                      <div
                        aria-hidden="true"
                        className="contract-pixel-bg pointer-events-none absolute inset-0 z-0 opacity-60"
                      />
                      <div className="relative z-10">
                        <p className="text-xs font-bold uppercase tracking-widest">
                          //EXPERIENCE TYPE//
                        </p>
                        <h2 className="text-xl font-black uppercase sm:text-2xl">
                          Professional
                        </h2>
                        <p className="mt-1 text-[10px] font-bold uppercase tracking-wide">
                          Select contract to view
                        </p>
                      </div>
                    </div>
                    <div className="relative z-10 flex justify-between px-3 py-2 text-[10px] uppercase tracking-widest">
                      <span>File status: sealed</span>
                      <span>Open →</span>
                    </div>
                  </div>
                }
                secondContent={
                  <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-black text-white">
                    <div className="relative z-10 flex justify-between px-3 py-2 text-[10px] font-bold uppercase tracking-widest">
                      <span>Contract // 02</span>
                      <span
                        className={
                          activeContract === "jobex"
                            ? "font-black text-[#00FF85]"
                            : "text-[#FF007A]"
                        }
                      >
                        {activeContract === "jobex" ? "Active" : "Not Active"}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        setContract("jobex");
                      }}
                      className="relative isolate flex h-25 w-full shrink-0 items-center justify-between overflow-hidden border-y-2 border-[#FF007A] bg-[#FF007A] px-3 text-left text-sm font-black uppercase tracking-wider text-black focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-white sm:text-base"
                    >
                      <span className="relative z-10">
                        Open Professional Contract
                      </span>
                      <span
                        aria-hidden="true"
                        className="relative z-10 text-2xl"
                      >
                        →
                      </span>
                    </button>

                    <div className="relative z-10 flex justify-between px-3 py-2 text-[10px] uppercase tracking-widest">
                      <span>Access granted</span>
                      <span>Select →</span>
                    </div>
                  </div>
                }
                gridSize={20}
                pixelColor="#FF007A"
                once={false}
                animationStepDuration={0.4}
                className="custom-pixel-card"
              />
            </AnimatedContent>
          </div>
          <div className="lg:row-start-2">
            <AnimatedContent
              distance={100}
              direction="vertical"
              reverse={false}
              duration={0.8}
              ease="power3.out"
              initialOpacity={0}
              animateOpacity
              scale={1}
              threshold={0.1}
              delay={1}
            >
              <PixelTransition
                firstContent={
                  <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-black text-white">
                    <div className="relative z-10 flex justify-between px-3 py-2 text-[10px] font-bold uppercase tracking-widest">
                      <span>Contract // 03</span>
                      <span
                        className={
                          activeContract === "projects"
                            ? "font-black text-[#00FF85]"
                            : "text-[#FF007A]"
                        }
                      >
                        {activeContract === "projects"
                          ? "Active"
                          : "Not Active"}
                      </span>
                    </div>
                    <div className="relative isolate overflow-hidden border-y-2 border-[#FF007A] bg-[#00F0FF] px-2 py-4 text-center text-black">
                      <div
                        aria-hidden="true"
                        className="contract-pixel-bg pointer-events-none absolute inset-0 z-0 opacity-60"
                      />
                      <div className="relative z-10">
                        <p className="text-xs font-bold uppercase tracking-widest">
                          //EXPERIENCE TYPE//
                        </p>
                        <h2 className="text-xl font-black uppercase sm:text-2xl">
                          Projects
                        </h2>
                        <p className="mt-1 text-[10px] font-bold uppercase tracking-wide">
                          Select contract to view
                        </p>
                      </div>
                    </div>
                    <div className="relative z-10 flex justify-between px-3 py-2 text-[10px] uppercase tracking-widest">
                      <span>File status: sealed</span>
                      <span>Open →</span>
                    </div>
                  </div>
                }
                secondContent={
                  <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-black text-white">
                    <div className="relative z-10 flex justify-between px-3 py-2 text-[10px] font-bold uppercase tracking-widest">
                      <span>Contract // 03</span>
                      <span
                        className={
                          activeContract === "projects"
                            ? "font-black text-[#00FF85]"
                            : "text-[#FF007A]"
                        }
                      >
                        {activeContract === "projects"
                          ? "Active"
                          : "Not Active"}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        setContract("projects");
                      }}
                      className="relative isolate flex h-25 w-full shrink-0 items-center justify-between overflow-hidden border-y-2 border-[#FF007A] bg-[#FF007A] px-3 text-left text-sm font-black uppercase tracking-wider text-black focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-white sm:text-base"
                    >
                      <span className="relative z-10">
                        Open Projects Contract
                      </span>
                      <span
                        aria-hidden="true"
                        className="relative z-10 text-2xl"
                      >
                        →
                      </span>
                    </button>

                    <div className="relative z-10 flex justify-between px-3 py-2 text-[10px] uppercase tracking-widest">
                      <span>Access granted</span>
                      <span>Select →</span>
                    </div>
                  </div>
                }
                gridSize={20}
                pixelColor="#FF007A"
                once={false}
                animationStepDuration={0.4}
                className="custom-pixel-card"
              />
            </AnimatedContent>
          </div>
          <div className="lg:row-start-2">
            <AnimatedContent
              distance={100}
              direction="vertical"
              reverse={false}
              duration={0.8}
              ease="power3.out"
              initialOpacity={0}
              animateOpacity
              scale={1}
              threshold={0.1}
              delay={1}
            >
              <PixelTransition
                firstContent={
                  <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-black text-white">
                    <div className="relative z-10 flex justify-between px-3 py-2 text-[10px] font-bold uppercase tracking-widest">
                      <span>Contract // 04</span>
                      <span
                        className={
                          activeContract === "awards"
                            ? "font-black text-[#00FF85]"
                            : "text-[#FF007A]"
                        }
                      >
                        {activeContract === "awards" ? "Active" : "Not Active"}
                      </span>
                    </div>
                    <div className="relative isolate overflow-hidden border-y-2 border-[#FF007A] bg-[#00F0FF] px-2 py-4 text-center text-black">
                      <div
                        aria-hidden="true"
                        className="contract-pixel-bg pointer-events-none absolute inset-0 z-0 opacity-60"
                      />
                      <div className="relative z-10">
                        <p className="text-xs font-bold uppercase tracking-widest">
                          //EXPERIENCE TYPE//
                        </p>
                        <h2 className="text-xl font-black uppercase sm:text-2xl">
                          Awards
                        </h2>
                        <p className="mt-1 text-[10px] font-bold uppercase tracking-wide">
                          Select contract to view
                        </p>
                      </div>
                    </div>
                    <div className="relative z-10 flex justify-between px-3 py-2 text-[10px] uppercase tracking-widest">
                      <span>File status: sealed</span>
                      <span>Open →</span>
                    </div>
                  </div>
                }
                secondContent={
                  <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-black text-white">
                    <div className="relative z-10 flex justify-between px-3 py-2 text-[10px] font-bold uppercase tracking-widest">
                      <span>Contract // 01</span>
                      <span
                        className={
                          activeContract === "awards"
                            ? "font-black text-[#00FF85]"
                            : "text-[#FF007A]"
                        }
                      >
                        {activeContract === "awards" ? "Active" : "Not Active"}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        setContract("awards");
                      }}
                      className="relative isolate flex h-25 w-full shrink-0 items-center justify-between overflow-hidden border-y-2 border-[#FF007A] bg-[#FF007A] px-3 text-left text-sm font-black uppercase tracking-wider text-black focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-white sm:text-base"
                    >
                      <span className="relative z-10">
                        Open Awards Contract
                      </span>
                      <span
                        aria-hidden="true"
                        className="relative z-10 text-2xl"
                      >
                        →
                      </span>
                    </button>

                    <div className="relative z-10 flex justify-between px-3 py-2 text-[10px] uppercase tracking-widest">
                      <span>Access granted</span>
                      <span>Select →</span>
                    </div>
                  </div>
                }
                gridSize={20}
                pixelColor="#FF007A"
                once={false}
                animationStepDuration={0.4}
                className="custom-pixel-card"
              />
            </AnimatedContent>
          </div>
          <div className="relative z-10 col-span-full min-w-0 w-full min-h-80 max-h-none overflow-visible rounded-2xl border-2 border-[#FF007A] bg-black font-spaceG text-black lg:col-start-3 lg:row-start-1 lg:col-span-2 lg:row-span-2 lg:max-h-screen lg:overflow-scroll">
            {activeContract === "none" && (
              <div className="flex min-h-80 items-center justify-center lg:h-full">
                <h2 className="text-center text-3xl text-white font-spaceG font-bold sm:text-4xl lg:text-5xl">
                  Connection Terminated
                </h2>
              </div>
            )}
            {activeContract === "projects" && (
              <AnimatedContent
                distance={50}
                direction="vertical"
                reverse={false}
                duration={0.8}
                ease="power3.out"
                initialOpacity={0}
                animateOpacity
                scale={1}
                threshold={0.1}
                delay={0}
              >
                <div className="flex min-w-0 flex-col gap-3 rounded-2xl sm:gap-4 lg:h-full lg:gap-5">
                  <h2 className="rounded-tl-xl rounded-tr-xl bg-[#FF007A] px-2 py-2 text-center text-2xl text-black sm:text-3xl lg:flex-1 lg:px-0 lg:py-0 lg:text-4xl">
                    Projects
                  </h2>
                  <div className="min-w-0 w-full flex-1 rounded-2xl border-2 border-[#FF007A] font-spaceG">
                    <Carousel
                      items={[...projects]
                        .sort(
                          (a, b) =>
                            getProjectUpdateValue(b.date_updated) -
                            getProjectUpdateValue(a.date_updated),
                        )
                        .map(
                          (project): CarouselItem => ({
                            id: project.id,
                            title: project.title,
                            photo: project.photo,
                            date: project.date_created,
                            date_update: project.date_updated,
                            description: project.description,
                            skills: project.skills,
                            link: project.website,
                            photoPosition: project.photoPosition,
                          }),
                        )}
                      baseWidth={612}
                      autoplay
                      autoplayDelay={3000}
                      pauseOnHover
                      loop
                      round={false}
                    />
                  </div>
                </div>
              </AnimatedContent>
            )}
            {activeContract === "awards" && (
              <AnimatedContent
                distance={50}
                direction="vertical"
                reverse={false}
                duration={0.8}
                ease="power3.out"
                initialOpacity={0}
                animateOpacity
                scale={1}
                threshold={0.1}
                delay={0}
              >
                <div className="flex min-w-0 flex-col gap-3 rounded-2xl sm:gap-4 lg:h-full lg:gap-5">
                  <h2 className="rounded-tl-xl rounded-tr-xl bg-[#FF007A] px-2 py-2 text-center text-2xl text-black sm:text-3xl lg:flex-1 lg:px-0 lg:py-0 lg:text-4xl">
                    Awards
                  </h2>
                  <div className="min-w-0 w-full flex-1 rounded-2xl border-2 border-[#FF007A] font-spaceG">
                    <Carousel
                      items={awards.map(
                        (award): CarouselItem => ({
                          id: award.id,
                          title: award.name,
                          awarder: award.awarder,
                          award_date: award.award_date,
                          icon: award.badge,
                        }),
                      )}
                      baseWidth={612}
                      autoplay
                      autoplayDelay={3000}
                      pauseOnHover
                      loop
                      round={false}
                    />
                  </div>
                </div>
              </AnimatedContent>
            )}
            {activeContract === "education" && (
              <AnimatedContent
                distance={50}
                direction="vertical"
                reverse={false}
                duration={0.8}
                ease="power3.out"
                initialOpacity={0}
                animateOpacity
                scale={1}
                threshold={0.1}
                delay={0}
              >
                <div className="flex min-w-0 flex-col gap-3 rounded-2xl sm:gap-4 lg:h-full lg:gap-5">
                  <h2 className="rounded-tl-xl rounded-tr-xl bg-[#FF007A] px-2 py-2 text-center text-2xl text-black sm:text-3xl lg:flex-1 lg:px-0 lg:py-0 lg:text-4xl">
                    Education
                  </h2>
                  <div className="min-w-0 w-full flex-1 rounded-2xl border-2 border-[#FF007A] font-spaceG">
                    <Carousel
                      items={education.map(
                        (edu): CarouselItem => ({
                          id: edu.id,
                          title: edu.degree,
                          company: edu.school,
                          degree: edu.degree,
                          location: edu.location,
                          minor: edu.minor,
                          start: edu.start_date,
                          gpa: edu.gpa,
                          end: edu.end_date,
                          courses: edu.courses,
                        }),
                      )}
                      baseWidth={612}
                      autoplay
                      autoplayDelay={3000}
                      pauseOnHover
                      loop
                      round={false}
                    />
                  </div>
                </div>
              </AnimatedContent>
            )}
            {activeContract === "jobex" && (
              <AnimatedContent
                distance={50}
                direction="vertical"
                reverse={false}
                duration={0.8}
                ease="power3.out"
                initialOpacity={0}
                animateOpacity
                scale={1}
                threshold={0.1}
                delay={0}
              >
                <div className="flex min-w-0 flex-col gap-3 rounded-2xl sm:gap-4 lg:h-full lg:gap-5">
                  <h2 className="rounded-tl-xl rounded-tr-xl bg-[#FF007A] px-2 py-2 text-center text-2xl text-black sm:text-3xl lg:flex-1 lg:px-0 lg:py-0 lg:text-4xl">
                    Experience
                  </h2>
                  <div className="min-w-0 w-full flex-1 rounded-2xl border-2 border-[#FF007A] font-spaceG">
                    <Carousel
                      items={jobs.map(
                        (job): CarouselItem => ({
                          id: job.id,
                          title: job.title,
                          company: job.company,
                          start: job.start,
                          end: job.end,
                          description: job.description,
                          skills: job.skills,
                        }),
                      )}
                      baseWidth={612}
                      autoplay
                      autoplayDelay={3000}
                      pauseOnHover
                      loop
                      round={false}
                    />
                  </div>
                </div>
              </AnimatedContent>
            )}
          </div>
        </main>
      </section>
      <div className="w-full h-15 bg-[#0B0B0F]"></div>
      <section id="socials-page" className="bg-[#0B0B0F]">
        <div id="social-link" className="social-class text-white">
          <h2 className="relative z-10 mb-5 w-fit max-w-full bg-[#FF007A] pl-2 text-4xl text-black font-spaceG sm:text-5xl lg:mr-5 lg:min-w-62 lg:max-w-62 lg:text-6xl">
            <DecryptedText
              text={"SOCIALS"}
              animateOn="view"
              clickMode="once"
              speed={50}
              maxIterations={20}
            />
          </h2>
          <div className="grid grid-cols-3 gap-2 px-2 pt-5 pb-10 sm:gap-3 sm:px-4 lg:gap-5">
            {socials.map((social, index) => (
              <div
                key={social.name}
                className="relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border-2 border-[#FF007A] bg-black text-white"
              >
                <div className="relative z-10 flex justify-between px-3 py-2 text-[10px] font-bold uppercase tracking-widest">
                  <span>Social // {String(index + 1).padStart(2, "0")}</span>
                  <span className="text-[#00FF85]">Available</span>
                </div>

                <a
                  href={
                    social.link ??
                    (social.email ? `mailto:${social.email}` : undefined)
                  }
                  target={social.link ? "_blank" : undefined}
                  rel={social.link ? "noreferrer" : undefined}
                  className="block border-y-2 border-[#FF007A] bg-[#00F0FF] px-2 py-4 text-center text-black transition-colors hover:bg-[#00d9e8] focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-black"
                >
                  <h2 className="wrap-break-word text-xl font-black uppercase sm:text-2xl">
                    {social.name}
                  </h2>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-wide">
                    {social.button ?? social.email ?? "Open channel"} →
                  </p>
                </a>

                <div className="relative z-10 flex items-center justify-between gap-2 px-3 py-2 text-[10px] uppercase tracking-widest">
                  <span>Connection open</span>
                  <a
                    href={social.link ?? `mailto:${social.email ?? ""}`}
                    className="font-bold text-[#00F0FF] underline"
                  >
                    {social.button ?? social.email ?? "Open channel"} →
                  </a>
                </div>
              </div>
            ))}
          </div>
          <h3 className="pl-1 font-spaceG">
            Created by Zaeya DeBenedetti 2026
          </h3>
        </div>
      </section>
    </>
  );
}

export default App;
