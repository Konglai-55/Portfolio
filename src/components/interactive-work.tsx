import Image from "next/image";
import styles from "./interactive-work.module.css";

const studio = "https://xinggou.mjjmc.xyz";
export const exhibits = [
  { key: "vyra", name: "越岚航空 VYRA", action: "转动货运无人机，看看货舱怎么拆。再切换两条路线，算算直飞能少走多远。", alt: "越岚 V12 货运无人机飞过暮色中的滨江城市" },
  { key: "torq", name: "砺矩动力 TORQ", action: "拆开机械臂的肘关节，量一量线束要穿过多大的孔，再选电机。", alt: "砺矩 T85 关节电机的铜线圈与中空走线" },
  { key: "tidal", name: "潮汐观测 Tidal", action: "拖动时光镜，找出黄河的旧入海口，再为一段海岸安排复测。", alt: "黄河三角洲两期卫星影像中的新旧河道" },
  { key: "packgo", name: "打包走 Packgo", action: "在微缩仓库里拣三单货。合在一起走一趟，能少走几米？", alt: "打包走的三排彩色货架、打包台和拣货单" },
  { key: "roll", name: "过片 Roll 36", action: "翻一卷底片，挑几张照片，排成一页接触印样。", alt: "胶片摄影档案里的黑色胶卷与展开的底片" },
  { key: "whale", name: "鲸息", action: "听一段水下录音，再看尾鳍边缘的缺口，认出同一头座头鲸。", alt: "鲸息封面上跃出海面的座头鲸与红日" },
  { key: "doorstory", name: "屋记", action: "老照片里有个细节，能看出当年那扇门往哪边开。", alt: "屋记里老屋的房门" },
  { key: "bentwood", name: "弯木志", action: "拆开一把弯木椅，看看六件木构件如何接在一起。", alt: "弯木椅的曲线与木纹" },
  { key: "echo", name: "回声音乐厅", action: "从第七排换到侧座，看看舞台在眼前偏了多少。", alt: "回声音乐厅红色海报里的钢琴与纪念票" },
  { key: "homebound", name: "归途", action: "转动微缩街景，跟着 17 路车看一条街的三十年。", alt: "归途封面上的红色 17 路公交车" },
  { key: "nightlight", name: "晚安，城市", action: "一扇窗就是一个像素。用整栋楼的灯画张生日卡。", alt: "晚安城市的夜空里游过一头鲸" },
  { key: "islet", name: "间屿建筑", action: "把建筑照片和剖面线稿放在一起，看看光是怎么进屋的。", alt: "海边混凝土建筑上的圆形开口" },
  { key: "louma", name: "Louma", action: "输入家里那面墙的宽度，试试单椅旁还放不放得下边几。", alt: "Louma 的红色躺椅、边几和落地灯" },
  { key: "pulse", name: "PULSE 08", action: "在三维鼓机上敲一段节奏，导出自己的 WAV 音频。", alt: "PULSE 08 三维鼓机的面板" },
].map(item => {
  const study = ["islet", "louma", "pulse"].includes(item.key);
  const version = ["torq", "tidal", "packgo"].includes(item.key) ? "?v=20270101"
    : ["roll", "whale"].includes(item.key) ? "" : "?v=20261231";
  return {
    ...item,
    url: studio + (study ? "/" : "/sites/") + item.key,
    image: item.key === "vyra" ? studio + "/media/vyra/cover.webp?v=20270102"
      : studio + "/media/" + (study ? "studies/" : "company/") + item.key + ".webp" + version,
  };
});

// Return the elements to the same translation pass as the surrounding page.
export function interactiveWork(home = false) {
  return (
    <div id="interactive" className={`xg-exhibits ${styles.grid}`}>
      {exhibits.map((item, i) => (
        <a key={item.key} href={item.url} hrefLang="zh-CN">
          <span>
            <Image src={item.image} alt={item.alt} width={1280} height={item.key === "vyra" ? 720 : 800} unoptimized
              loading={!home && i === 0 ? "eager" : "lazy"} />
          </span>
          <b>{item.name}<i aria-hidden="true">↗</i></b>
          <small>{item.action}</small>
        </a>
      ))}
    </div>
  );
}
