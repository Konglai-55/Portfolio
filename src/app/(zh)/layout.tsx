import type { Metadata, Viewport } from "next";
import DocumentLayout from "@/components/document-layout";

const description = "我是梁熙坤，独立网站设计师和全栈开发者。在这里比较无人机跨江路线、试选电机、查看卫星影像，再翻四份项目手记，了解企业官网、外贸独立站和多语言后台的设计与交付。";

export const metadata: Metadata = {
  title: {
    default: "网站制作与企业官网建设｜独立开发者梁熙坤",
    template: "%s｜梁熙坤",
  },
  description,
  metadataBase: new URL("https://portfolio.mjjmc.xyz"),
  alternates: { canonical: "/", languages: { "zh-CN": "/", en: "/en", "x-default": "/" } },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    siteName: "梁熙坤 · 形构 Form × Build",
    title: "网站制作与企业官网建设｜独立开发者梁熙坤",
    description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "网站制作与企业官网建设｜独立开发者梁熙坤",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0d161c",
};

export default function ChineseLayout({ children }: { children: React.ReactNode }) { return <DocumentLayout>{children}</DocumentLayout>; }
