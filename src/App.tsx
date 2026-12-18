import { useEffect } from "react";
import {
  motion,
  MotionConfig,
  useScroll,
  useReducedMotion,
} from "motion/react";
import { Globe, ChevronDown } from "lucide-react";
import { Language, usePreference, useLanguage } from "./state";
import { ui } from "./data/ui";
import { profile, type Lang } from "./data/profile";
import {
  Hero,
  About,
  Experience,
  Skills,
  Contact,
} from "./components/sections/Sections";
import { Projects } from "./components/projects/Projects";
import { Social } from "./components/Common";
function LanguageSwitcher({ change }: { change: (lang: Lang) => void }) {
  const l = useLanguage();
  const { scrollYProgress } = useScroll();
  return (
    <header>
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
      <div className="wrap flex justify-end">
        <label>
          <Globe size={16} />
          {l === "en" ? "EN" : "PT-BR"}
          <ChevronDown size={15} />
          <select
            aria-label={ui.lang[l]}
            value={l}
            onChange={(e) => change(e.target.value as Lang)}
          >
            <option value="pt-BR">PT-BR</option>
            <option value="en">EN</option>
          </select>
        </label>
      </div>
    </header>
  );
}
export default function App() {
  const [l, change] = usePreference<Lang>("language", "pt-BR", "en");
  const reduced = !!useReducedMotion();
  useEffect(() => {
    document.documentElement.lang = l;
    document.title =
      profile.name +
      " | " +
      (l === "en"
        ? "Back-end and Full Stack Developer"
        : "Desenvolvedor Back-end e Full Stack");
  }, [l]);
  useEffect(() => {
    document.documentElement.classList.toggle("reduce", reduced);
  }, [reduced]);
  return (
    <Language.Provider value={l}>
      <MotionConfig reducedMotion={reduced ? "always" : "never"}>
        <a href="#conteudo" className="skip">
          {ui.skip[l]}
        </a>
        <LanguageSwitcher change={change} />
        <main id="conteudo">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
        </main>
        <footer>
          <div className="wrap flex flex-wrap gap-5 items-center justify-between">
            <div>
              © {new Date().getFullYear()} {profile.full}
              <small className="block mt-1">{ui.made[l]}</small>
            </div>
            <Social />
          </div>
        </footer>
      </MotionConfig>
    </Language.Provider>
  );
}
