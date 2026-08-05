"use client"

import { useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { useLanguage } from "@/contexts/language-context"
import skillsData from "@/data/skills.json"
import { Panel, SegmentedButton, StatusBar, Toolbar } from "../ui"

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons"

/** Official logo per technology, served from the devicon CDN. */
const skillLogos: Record<string, string> = {
  React: `${DEVICON}/react/react-original.svg`,
  "Next.js": `${DEVICON}/nextjs/nextjs-original.svg`,
  TypeScript: `${DEVICON}/typescript/typescript-original.svg`,
  "Tailwind CSS": `${DEVICON}/tailwindcss/tailwindcss-original.svg`,
  "Node.js": `${DEVICON}/nodejs/nodejs-original.svg`,
  Python: `${DEVICON}/python/python-original.svg`,
  PostgreSQL: `${DEVICON}/postgresql/postgresql-original.svg`,
  MongoDB: `${DEVICON}/mongodb/mongodb-original.svg`,
  Docker: `${DEVICON}/docker/docker-original.svg`,
  Kubernetes: `${DEVICON}/kubernetes/kubernetes-plain.svg`,
  Git: `${DEVICON}/git/git-original.svg`,
  FastAPI: `${DEVICON}/fastapi/fastapi-original.svg`,
  Django: `${DEVICON}/django/django-plain.svg`,
  ".NET": `${DEVICON}/dot-net/dot-net-original.svg`,
  Jenkins: `${DEVICON}/jenkins/jenkins-original.svg`,
  Elasticsearch: `${DEVICON}/elasticsearch/elasticsearch-original.svg`,
  Redis: `${DEVICON}/redis/redis-original.svg`,
  Linux: `${DEVICON}/linux/linux-original.svg`,
  Proxmox: `${DEVICON}/proxmox/proxmox-original.svg`,
  C: `${DEVICON}/c/c-original.svg`,
  "C++": `${DEVICON}/cplusplus/cplusplus-original.svg`,
  "C#": `${DEVICON}/csharp/csharp-original.svg`,
  Java: `${DEVICON}/java/java-original.svg`,
  Rust: `${DEVICON}/rust/rust-original.svg`,
  JavaScript: `${DEVICON}/javascript/javascript-original.svg`,
  SQL: `${DEVICON}/mysql/mysql-original.svg`,
}

/** Skills.sys — the installed tech stack, filterable by category. */
export function SkillsApp() {
  const { t } = useLanguage()
  const [category, setCategory] = useState<string | null>(null)

  const categories = skillsData.categories
  const visible = category ? categories.filter((c) => c.title.en === category) : categories
  const total = categories.reduce((sum, c) => sum + c.skills.length, 0)

  return (
    <div className="flex h-full flex-col">
      <Toolbar>
        <SegmentedButton active={category === null} onClick={() => setCategory(null)}>
          {t({ fr: "Tout", en: "All" })}
        </SegmentedButton>
        {categories.map((c) => (
          <SegmentedButton
            key={c.title.en}
            active={category === c.title.en}
            onClick={() => setCategory(c.title.en)}
            tone="var(--os-green)"
          >
            {t(c.title)}
          </SegmentedButton>
        ))}
      </Toolbar>

      <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-4 sm:p-5">
        {visible.map((cat) => (
          <section key={cat.title.en}>
            <h2 className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-os-muted">
              {t(cat.title)} — {cat.skills.length}
            </h2>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
              {cat.skills.map((skill, index) => {
                const logo = skillLogos[skill.name]
                return (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(index * 0.03, 0.25), duration: 0.25 }}
                  >
                    <Panel interactive className="flex items-center gap-2.5 p-2">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[5px] border-2 border-os-ink bg-os-panel-2">
                        {logo ? (
                          <Image
                            src={logo}
                            alt=""
                            width={20}
                            height={20}
                            className="h-5 w-5 object-contain"
                            unoptimized
                          />
                        ) : (
                          <span className="font-mono text-[10px] font-black text-os-accent">
                            {skill.name.slice(0, 2).toUpperCase()}
                          </span>
                        )}
                      </span>
                      <span className="truncate text-sm font-semibold">{skill.name}</span>
                    </Panel>
                  </motion.div>
                )
              })}
            </div>
          </section>
        ))}
      </div>

      <StatusBar>
        <span>
          {total} {t({ fr: "technologies installees", en: "technologies installed" })}
        </span>
        <span className="ml-auto">
          {categories.length} {t({ fr: "categories", en: "categories" })}
        </span>
      </StatusBar>
    </div>
  )
}
