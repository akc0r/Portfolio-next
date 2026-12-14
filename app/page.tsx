import { Footer } from "@/components/footer"
import { Build } from "@/components/sections/build"
import { Contact } from "@/components/sections/contact"
import { Education } from "@/components/sections/education"
import { Experience } from "@/components/sections/experience"
import { Hero } from "@/components/sections/hero"
import { Projects } from "@/components/sections/projects"
import { Skills } from "@/components/sections/skills"
import { SideRail } from "@/components/side-rail"
import { SiteHeader } from "@/components/site-header"

/** Section order here must match `SECTIONS` in lib/sections.ts. */
export default function Portfolio() {
  return (
    <>
      <SideRail />
      <div className="lg:pl-14">
        <SiteHeader />
        <main>
          <Hero />
          <Build />
          <Projects />
          <Experience />
          <Skills />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}
