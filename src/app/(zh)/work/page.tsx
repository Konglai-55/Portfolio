import Link from "next/link";
import Image from "next/image";
import { ContentShell } from "@/components/content-shell";
import { exhibits, interactiveWork } from "@/components/interactive-work";
import styles from "@/components/content-shell.module.css";
import { projects } from "@/lib/projects";
import { caseNotes } from "@/lib/case-notes";
import { pageMetadata, siteUrl, email } from "@/lib/seo";

export const metadata = pageMetadata("网站设计作品集与项目手记", "我是梁熙坤，独立网站设计师和开发者。先试十个能操作的网站，再翻四份项目手记，看看产品目录、医院导航和多语言后台是怎么设计的。", "/work");
const notes: Record<string, [string, string]> = {
  "hill-nairobi": ["第一次来医院，先找科室还是先问人？", "HILL 的常见问题页把人工咨询留在问题旁。展开一个答案，其他问题和联系方式还在原处。"],
  "pixel-cafe-montreal": ["一张拼豆图，从店员上传到顾客挑选", "蒙特利尔的店员要给同一张图写三种语言的说明。我把图纸墙和编辑页并排放在手记里，看看哪一项会出现在顾客面前。"],
  "ruihe-engineering": ["同样是架空线路，采购要找哪种配件？", "我给三张现场图写上线路类别，把零件照片与设备安装图分开。采购和审厂的人各自有一条路可走。"],
  "suxin-furniture": ["一张酒店照片里，采购看中的是哪把椅子？", "这份家具外贸站还在设计中。顺着一张空间图往下看，哪些信息足够认出系列，哪些还需要工厂补齐？"],
};
const entries = [
  ...exhibits,
  ...projects.map(p => ({ name: p.title, url: siteUrl + "/work/" + p.slug })),
];

export default function WorkPage() {
  return <ContentShell title="网站设计作品集" intro="我是梁熙坤，网站的设计和开发都由我负责。第一次来，可以先去回声音乐厅坐坐。挑一个侧座，再换到第七排正中，看看钢琴挪了多远。" path="/work"
    section={{ title: "案例", href: "/work" }}
    schema={{ "@type": "ItemList", name: "网站设计作品集", numberOfItems: entries.length,
      itemListElement: entries.map(({ name, url }, i) => ({ "@type": "ListItem", position: i + 1, name, url })) }}>
    <nav className={styles.workNav} aria-label="作品目录">
      <a href="#interactive">互动网站 <sup>{exhibits.length}</sup></a>
      <a href="#cases">项目手记 <sup>{projects.length}</sup></a>
      <a href="https://xinggou.mjjmc.xyz/sites/echo" hrefLang="zh-CN">试坐第七排<span aria-hidden="true"> ↗</span></a>
    </nav>
    {interactiveWork()}
    <section className={styles.fieldNote}>
      <h2>一个座位，三处变化</h2>
      <div>
        <p>我在回声音乐厅里把座位图、舞台视角和票面上的座号连在一起。最容易出错的地方是换座。刚才选在左区，现在按方向键移到中间，最后拿到的票上该印哪个号？</p>
        <p>我让三处都读取当前选中的座位。你可以在 108 个座位间来回换，按回车拿一张纪念票，核对最后一次选择。音乐厅是虚构的，票也只供留念。</p>
        <a href="https://blog.mjjmc.xyz/concert-hall-seat-view#demo" hrefLang="zh-CN">看选座交互是怎么做的（中文）</a>
      </div>
    </section>
    <section id="cases" className={styles.caseIndex}>
      <h2>四份项目手记</h2>
      <p>下面是项目中保留下来的界面。我把每一处取舍写在对应的画面旁边，方便你对照着看。</p>
      <div className={styles.list}>{projects.map(p => (
        <div key={p.slug}>
          <Link href={`/work/${p.slug}`}><Image className={styles.thumb} src={`/images/cases/${p.slug}.webp`} alt={caseNotes[p.slug].title} width={720} height={450} sizes="(max-width:640px) 88vw, 45vw" quality={68} /></Link>
          <span className={styles.meta}>{p.title} · {p.status}</span>
          <h3><Link href={`/work/${p.slug}`}>{notes[p.slug][0]}</Link></h3>
          <p>{notes[p.slug][1]}</p>
        </div>
      ))}</div>
    </section>
    <section className={styles.fieldNote}>
      <h2>想做哪一类网站？</h2>
      <div>
        <p>如果你也卡在产品怎么分、资料怎么更新，发我一张现有页面的截图，圈出最难用的地方。</p>
        <p className={styles.related}><a href={`mailto:${email}`}>发邮件给梁熙坤</a><Link href="/#contact">微信和其他联系方式</Link></p>
        <div className={styles.related}><Link href="/services/company-website">企业官网设计与产品目录</Link><Link href="/services/international-website">外贸独立站与英文询盘</Link></div>
      </div>
    </section>
  </ContentShell>;
}
