// ข้อมูลที่ใช้ร่วมกันทุกหน้า: ชื่อเว็บ, เมนู, การ์ดหน้าแรก, ข้อความปุ่ม
// แก้ชื่อหรือคำอธิบายหัวข้อที่นี่ที่เดียว ทั้งเมนูและการ์ดหน้าแรกจะเปลี่ยนตาม

export default {
  name: "Digital One",
  url: "https://digitaloneoes.com",

  // true = บอก Google ยังไม่ให้เก็บเว็บ เปลี่ยนเป็น false เมื่อเนื้อหาจริงครบแล้ว
  noindex: true,

  topics: [
    {
      key: "vision",
      th: { title: "Digital One Vision", summary: "วิสัยทัศน์ แนวคิด และเป้าหมายของ OES" },
      en: { title: "Digital One Vision", summary: "The vision, ideas and goals of OES" },
    },
    {
      key: "research",
      th: {
        title: "Research & Global Financial System",
        since: "Since 2014",
        summary: "การค้นคว้า วิจัย และติดตามพัฒนาการของระบบการเงินโลก ตั้งแต่ปี 2014 ครอบคลุม CBDC, BIS, IMF, Digital Baht และโครงสร้างพื้นฐานทางการเงินดิจิทัล",
      },
      en: {
        title: "Research & Global Financial System",
        since: "Since 2014",
        summary: "Research into and tracking of the global financial system since 2014, covering CBDCs, the BIS, the IMF, the Digital Baht and digital financial infrastructure",
      },
    },
    {
      key: "oes-history",
      th: {
        title: "OES History & Technology",
        since: "Since 2014",
        summary: "ประวัติความเป็นมา พัฒนาการ เทคโนโลยี Blockchain และระบบนิเวศของ OES ตั้งแต่ปี 2014",
      },
      en: {
        title: "OES History & Technology",
        since: "Since 2014",
        summary: "The history, development, blockchain technology and ecosystem of OES since 2014",
      },
    },
    {
      key: "foundation",
      planned: true,
      th: {
        title: "Digital One Foundation",
        summary: "แนวคิดการจัดตั้งมูลนิธิดิจิทัล วัน เพื่อส่งเสริมการเรียนรู้ สร้างโอกาส และสนับสนุนการพัฒนาอย่างยั่งยืน",
      },
      en: {
        title: "Digital One Foundation",
        summary: "The concept of the Digital One Foundation: promoting learning, creating opportunity and supporting sustainable development",
      },
    },
    {
      key: "company",
      planned: true,
      th: { title: "Digital One Company", summary: "วิสัยทัศน์และแนวทางเบื้องต้นของบริษัท" },
      en: { title: "Digital One Company", summary: "The company's vision and initial direction" },
    },
  ],

  ui: {
    th: {
      tagline: "Knowledge • Research • A Better Tomorrow",
      home: "หน้าแรก",
      langSwitch: "EN",
      readMore: "อ่านต่อ",
      explore: "สำรวจเส้นทางของเรา",
      planned: "อยู่ระหว่างการวางแผนและยังมิได้เริ่มดำเนินการ เนื้อหาในหน้านี้เป็นการนำเสนอแนวคิดและแนวทางเบื้องต้นเท่านั้น",
      disclaimer: "เว็บไซต์นี้จัดทำขึ้นเพื่อวัตถุประสงค์ในการให้ข้อมูลและการศึกษาเท่านั้น มิใช่คำแนะนำหรือการชักชวนให้ลงทุน การกล่าวถึงองค์กรหรือหน่วยงานใด ๆ เป็นการอ้างอิงเพื่อการศึกษา และมิได้หมายความถึงการรับรองหรือความร่วมมือแต่อย่างใด",
    },
    en: {
      tagline: "Knowledge • Research • A Better Tomorrow",
      home: "Home",
      langSwitch: "ไทย",
      readMore: "Read more",
      explore: "Explore our journey",
      planned: "This initiative is at the planning stage and has not yet commenced operations. The content of this page presents the concept and initial direction only.",
      disclaimer: "This website is for information and education only. It is not investment advice or a solicitation to invest. References to any organisation are for educational purposes and do not imply endorsement or partnership.",
    },
  },
};
