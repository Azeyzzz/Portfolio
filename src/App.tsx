import { useState } from "react";
import headshot from "./assets/photo_cmu.jpg";
import filler from "./assets/contract-filler.png";
import DecryptedText from "./components/ui/DecryptedText";
import PixelTransition from "./components/sections/PixelTransition.tsx";
import AnimatedContent from "./components/ui/AnimatedContent.tsx";
import PixelBlast from "./components/layout/PixelBlast.tsx";
import SpecularButton from "./components/ui/SpecButton.tsx";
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
              <div className="min-w-0 w-full text-black bg-[#00F0FF] h-85 ml-0 rounded-2xl border-2 border-[#FF007A] mt-0 overflow-hidden lg:ml-10 lg:mt-5">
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
                  className="mx-auto aspect-[8/11] h-auto w-full max-w-80 rounded-2xl border-2 border-[#FF007A] object-cover lg:mx-0 lg:h-110 lg:w-80"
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
                  <img
                    src={filler}
                    alt="default pixel transition content, a cat!"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                }
                secondContent={
                  <div
                    id="exp-link"
                    className="exp-class w-full h-full overflow-scroll relative z-10 pointer-events-auto bg-[#0B0B0F]"
                  >
                    <h2 className="bg-[#FF007A] px-1 py-2 text-center text-lg leading-tight text-black sm:text-xl lg:px-0 lg:py-5 lg:text-4xl">
                      MY EDUCATION
                    </h2>
                    <div className="text-center pt-20">
                      <SpecularButton
                        size="lg"
                        radius={18}
                        tint="#ffffff"
                        tintOpacity={0}
                        blur={0}
                        textColor="#f5f5f5"
                        lineColor="#FF007A"
                        baseColor="#525252"
                        intensity={1}
                        shineSize={10}
                        shineFade={40}
                        thickness={1}
                        speed={0.35}
                        followMouse
                        proximity={250}
                        autoAnimate={false}
                        onClick={() => setContract("education")}
                      >
                        View Education
                      </SpecularButton>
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
                  <img
                    src={filler}
                    alt="default pixel transition content, a cat!"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                }
                secondContent={
                  <div
                    id="exp-link"
                    className="exp-class w-full h-full bg-black overflow-scroll relative z-10 pointer-events-auto "
                  >
                    <h2 className="bg-[#FF007A] px-1 py-2 text-center text-lg leading-tight text-black sm:text-xl lg:px-0 lg:py-5 lg:text-4xl">
                      PROFESSIONAL EXPERIENCE
                    </h2>
                    <div className="text-center pt-15">
                      <SpecularButton
                        size="lg"
                        radius={18}
                        tint="#ffffff"
                        tintOpacity={0}
                        blur={0}
                        textColor="#f5f5f5"
                        lineColor="#FF007A"
                        baseColor="#525252"
                        intensity={1}
                        shineSize={10}
                        shineFade={40}
                        thickness={1}
                        speed={0.35}
                        followMouse
                        proximity={250}
                        autoAnimate={false}
                        onClick={() => setContract("jobex")}
                      >
                        Professional Experience
                      </SpecularButton>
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
                  <img
                    src={filler}
                    alt="default pixel transition content, a cat!"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                }
                secondContent={
                  <div
                    id="exp-link"
                    className="exp-class w-full h-full bg-black overflow-scroll relative z-10 pointer-events-auto"
                  >
                    <h2 className="bg-[#FF007A] px-1 py-2 text-center text-lg leading-tight text-black sm:text-xl lg:px-0 lg:py-5 lg:text-4xl">
                      MY PROJECTS
                    </h2>
                    <div className="text-center pt-20">
                      <SpecularButton
                        size="lg"
                        radius={18}
                        tint="#ffffff"
                        tintOpacity={0}
                        blur={0}
                        textColor="#f5f5f5"
                        lineColor="#FF007A"
                        baseColor="#525252"
                        intensity={1}
                        shineSize={10}
                        shineFade={40}
                        thickness={1}
                        speed={0.35}
                        followMouse
                        proximity={250}
                        autoAnimate={false}
                        onClick={() => setContract("projects")}
                      >
                        Projects
                      </SpecularButton>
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
                  <img
                    src={filler}
                    alt="default pixel transition content"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                }
                secondContent={
                  <div
                    id="exp-link"
                    className="exp-class w-full h-full bg-black overflow-scroll relative z-10 pointer-events-auto "
                  >
                    <h2 className="bg-[#FF007A] px-1 py-2 text-center text-lg leading-tight text-black sm:text-xl lg:px-0 lg:py-5 lg:text-4xl">
                      MY AWARDS
                    </h2>
                    <div className="text-center pt-20">
                      <SpecularButton
                        size="lg"
                        radius={18}
                        tint="#ffffff"
                        tintOpacity={0}
                        blur={0}
                        textColor="#f5f5f5"
                        lineColor="#FF007A"
                        baseColor="#525252"
                        intensity={1}
                        shineSize={10}
                        shineFade={40}
                        thickness={1}
                        speed={0.35}
                        followMouse
                        proximity={250}
                        autoAnimate={false}
                        onClick={() => setContract("awards")}
                      >
                        Awards
                      </SpecularButton>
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
          <div className="relative z-10 col-span-full min-w-0 w-full min-h-[20rem] max-h-none overflow-visible rounded-2xl border-2 border-[#FF007A] bg-black font-spaceG text-black lg:col-start-3 lg:row-start-1 lg:col-span-2 lg:row-span-2 lg:max-h-screen lg:overflow-scroll">
            {activeContract === "none" && (
              <div className="flex min-h-[20rem] items-center justify-center lg:h-full">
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
                      items={projects.map(
                        (project): CarouselItem => ({
                          id: project.id,
                          title: project.title,
                          photo: project.photo,
                          date: project.date_created,
                          date_update: project.date_updated,
                          description: project.description,
                          link: project.website,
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
                  <h2 className="rounded-tl-xl rounded-tr-xl bg-[#FF007A] px-2 py-2 text-center text-2xl text-black sm:text-3xl lg:flex-1 lg:px-0 lg:py-0 lg:text-4xl"></h2>
                  <div className="min-w-0 w-full flex-1 rounded-2xl border-2 border-[#FF007A] font-spaceG">
                    <Carousel
                      items={awards.map(
                        (award): CarouselItem => ({
                          id: award.id,
                          title: award.name,
                          awarder: award.awarder,
                          date: award.date,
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
                          title: edu.school,
                          degree: edu.degree,
                          start: edu.start_date,
                          gpa: edu.gpa,
                          end: edu.end_date,
                          description: edu.info,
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
          <div className="grid grid-cols-1 gap-4 px-4 pt-5 pb-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {socials.map((social) => (
              <div
                className="min-w-0 rounded-2xl border-2 border-[#FF007A] p-3 lg:p-2"
                key={social.name}
              >
                <h2 className="break-words text-xl sm:text-2xl lg:text-3xl">
                  {social.name}
                </h2>
                <img src={social.logo}></img>
                <div className="text-center pt-5">
                  <SpecularButton
                    size="lg"
                    radius={18}
                    tint="#ffffff"
                    tintOpacity={0}
                    blur={0}
                    textColor="#f5f5f5"
                    lineColor="#FF007A"
                    baseColor="#525252"
                    intensity={1}
                    shineSize={10}
                    shineFade={40}
                    thickness={1}
                    speed={0.35}
                    followMouse
                    proximity={250}
                    autoAnimate={false}
                    onClick={() => setContract("awards")}
                  >
                    <a href={social.link}>{social.button || social.email}</a>
                  </SpecularButton>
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
