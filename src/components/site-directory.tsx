"use client";

import { useLocale } from "./locale-provider";
import { localize } from "@/lib/i18n";

import Link from "next/link";
import { services } from "@/lib/services";
import { guides } from "@/lib/guides";
import styles from "./site-directory.module.css";

export function SiteDirectory() {
  const locale = useLocale();
  return localize(<section className={styles.section} aria-labelledby="site-directory-title">
    <div className={styles.intro}><h2 id="site-directory-title">发来一件产品，<br />先看它该怎么卖。</h2><p>做企业官网，给我一页目录和客户常问的两个问题就够开个头。要做外贸站，再带一封隐去姓名和联系方式的英文询价。我会把买家从看图到发信要走的几步画给你看。</p><Link href="/about">了解独立开发者与合作方式</Link>
      <p><a href="https://blog.mjjmc.xyz/website-cost#budget" hrefLang="zh-CN">按页面和功能估算费用</a>　<a href="https://xinggou.mjjmc.xyz/ask" hrefLang="zh-CN">先问形构 AI</a></p></div>
    <div className={styles.links}><nav aria-label="网站开发服务"><h3>服务范围</h3>{services.map(s => <Link key={s.slug} href={`/services/${s.slug}`}>{s.title}</Link>)}<Link href="/services">查看网站制作服务</Link></nav><nav aria-label="案例与建站指南"><h3>案例与建站指南</h3><Link href="/work">网站作品集与四份项目手记</Link>{guides.map(g => <Link key={g.slug} href={`/guides/${g.slug}`}>{g.title}</Link>)}<Link href="/guides">查看全部指南</Link></nav></div>
  </section>, locale);
}
