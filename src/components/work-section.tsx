"use client";

import Link from "next/link";
import { useLocale } from "./locale-provider";
import { localize } from "@/lib/i18n";

import { MoveHorizontal } from "lucide-react";
import { projects } from "@/lib/projects";
import { interactiveWork } from "./interactive-work";
import { WorkShowcase } from "./work-showcase";
import styles from "./work-section.module.css";

const moreWorkStats = [
  {
    overline: "Manufacturing",
    value: "20",
    label: "家制造业官网",
  },
  {
    overline: "Global commerce",
    value: "50",
    label: "家外贸独立站",
  },
  {
    overline: "Corporate",
    value: "100",
    label: "家企业官网",
  },
  {
    overline: "Bespoke needs",
    value: "MORE",
    label: "细分行业与定制需求",
  },
] as const;

export function WorkSection() {
  const locale = useLocale();
  return localize((
    <section id="work" className={styles.section}>
      <div className={styles.watermark} aria-hidden="true">
        WORK
      </div>

      <div className={styles.container}>
        <header className={styles.sectionHeader} data-reveal="soft">
          <p>
            <span>01</span>
            Form · Build · Result
          </p>
          <small>Selected work / 2024—2026</small>
        </header>

        <div className={styles.headingGrid}>
          <div className={styles.heading} data-reveal="left">
            <p>我的作品 / Selected archive</p>
            <h2 data-reveal="title">
              先挑一个座位，
              <span>看舞台换个角度。</span>
            </h2>
          </div>

          <div className={styles.galleryIntro} data-reveal="right">
            <p>
              十个可以亲手试的网站。去回声音乐厅换个座位，或在《过片》挑几格底片，印一张自己的接触印样。
            </p>
            <div className={styles.scrollCue}>
              <MoveHorizontal size={18} strokeWidth={1.4} aria-hidden="true" />
              <span>
                Scroll-linked archive
                <small>上下滚动浏览精选作品</small>
              </span>
            </div>
          </div>
        </div>

        {interactiveWork(true)}
      </div>

      <WorkShowcase projects={projects} />

      <div
        className={styles.moreWorks}
        aria-labelledby="more-works-title"
        data-reveal="soft"
      >
        <div className={styles.container}>
          <div className={styles.moreWorksHeader}>
            <div>
              <p>Beyond the selected four / 更多作品</p>
              <h3 id="more-works-title">
                同是做官网，
                <span>难点各不相同。</span>
              </h3>
            </div>
            <p>
              做铁路配件目录，先要弄清采购怎么找零件。换成蒙特利尔的拼豆店，我更在意店主明天添一张新图要填几次。
            </p>
          </div>
        </div>

        <div className={styles.moreWorksViewport}>
          <div className={styles.moreWorksTrack}>
            {[0, 1].map((copyIndex) => (
              <div
                key={copyIndex}
                className={styles.moreWorksGroup}
                role={copyIndex === 0 ? "list" : undefined}
                aria-hidden={copyIndex === 1 ? true : undefined}
              >
                {moreWorkStats.map((item) => (
                  <div
                    key={`${copyIndex}-${item.overline}`}
                    className={styles.moreWorksItem}
                    role={copyIndex === 0 ? "listitem" : undefined}
                  >
                    <small>{item.overline}</small>
                    <strong>
                      <b>{item.value}</b>
                      <span>{item.label}</span>
                    </strong>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className={`${styles.container} ${styles.moreWorksFooter}`}>
          <span>Different industry · Different scale · Same ownership</span>
          <p><Link href="/work#cases">对照四个项目的界面和设计手记</Link></p>
        </div>
      </div>

      <div className={styles.container}>
        <footer className={styles.archiveFooter} data-reveal="soft">
          <span>Form × Build · Selected archive</span>
          <p><Link href="/work">查看网站设计作品集</Link></p>
        </footer>
      </div>
    </section>
  ), locale);
}
