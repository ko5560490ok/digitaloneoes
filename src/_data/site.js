// ข้อมูลที่ใช้ร่วมกันทุกหน้า: ชื่อเว็บ, เมนู, เส้นทาง 5 หัวข้อในหน้าแรก, ข้อความปุ่ม
// แก้ชื่อหรือคำอธิบายหัวข้อที่นี่ที่เดียว ทั้งเมนู หน้าแรก และหัวหน้ารายละเอียดจะเปลี่ยนตาม
//
// ในแต่ละหัวข้อ:
//   nav     = ชื่อสั้นในเมนูด้านบน
//   title   = ชื่อเต็ม (หัวหน้ารายละเอียด + เส้นทางหน้าแรก)
//   short   = คำอธิบายสั้นใต้ไอคอนในหน้าแรก
//   summary = คำอธิบายเต็มใต้หัวหน้ารายละเอียด และใช้เป็นคำอธิบายสำหรับ Google
//   icon    = เส้น SVG ของไอคอน (viewBox 0 0 24 24)

export default {
  name: "Digital One OES",
  url: "https://digitaloneoes.com",

  // true = บอก Google ยังไม่ให้เก็บเว็บ เปลี่ยนเป็น false เมื่อเนื้อหาจริงครบแล้ว
  noindex: true,

  topics: [
    {
      key: "vision",
      icon: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
      th: {
        nav: "Vision",
        title: "Digital One Vision",
        short: "วิสัยทัศน์ แนวคิด และเป้าหมายของ OES",
        summary: "วิสัยทัศน์ แนวคิด และเป้าหมายของ OES",
      },
      en: {
        nav: "Vision",
        title: "Digital One Vision",
        short: "The vision, ideas and goals of OES",
        summary: "The vision, ideas and goals of OES",
      },
    },
    {
      key: "research",
      since: "Since 2014",
      icon: '<path d="M4 20V14M9 20V10M14 20V12M19 20V6M3 9l6-4 5 3 6-5"/>',
      th: {
        nav: "Research",
        title: "Research & Global Financial System",
        short: "การค้นคว้าและติดตามพัฒนาการของระบบการเงินโลก",
        summary: "การค้นคว้า วิจัย และติดตามพัฒนาการของระบบการเงินโลก ตั้งแต่ปี 2014 ครอบคลุม CBDC, BIS, IMF, เงินบาทดิจิทัล และโครงสร้างพื้นฐานทางการเงินดิจิทัล",
      },
      en: {
        nav: "Research",
        title: "Research & Global Financial System",
        short: "Research into the development of the global financial system",
        summary: "Research into and tracking of the global financial system since 2014, covering CBDCs, the BIS, the IMF, the Digital Baht and digital financial infrastructure",
      },
    },
    {
      key: "oes-history",
      since: "Since 2014",
      icon: '<path d="M12 3l4 2v4l-4 2-4-2V5zM5 13l4 2v4l-4 2-4-2v-4zM19 13l4 2v4l-4 2-4-2v-4zM9 15l3-4 3 4"/>',
      th: {
        nav: "OES History",
        title: "OES History & Technology",
        short: "ประวัติความเป็นมา เทคโนโลยีบล็อกเชน และระบบนิเวศของ OES",
        summary: "ประวัติความเป็นมา พัฒนาการ เทคโนโลยีบล็อกเชน และระบบนิเวศของ OES ตั้งแต่ปี 2014",
      },
      en: {
        nav: "OES History",
        title: "OES History & Technology",
        short: "The history, blockchain technology and ecosystem of OES",
        summary: "The history, development, blockchain technology and ecosystem of OES since 2014",
      },
    },
    {
      key: "foundation",
      planned: true,
      icon: '<path d="M12 21V11M12 11c0-4 3-6 7-6 0 4-3 6-7 6zM12 14c0-3-2-5-6-5 0 3 2 5 6 5z"/>',
      th: {
        nav: "Foundation",
        title: "Digital One Foundation",
        short: "แนวคิดการจัดตั้งมูลนิธิ เพื่อส่งเสริมการเรียนรู้และการพัฒนาอย่างยั่งยืน",
        summary: "แนวคิดการจัดตั้งมูลนิธิดิจิทัล วัน เพื่อส่งเสริมการเรียนรู้ สร้างโอกาส และสนับสนุนการพัฒนาอย่างยั่งยืน",
      },
      en: {
        nav: "Foundation",
        title: "Digital One Foundation",
        short: "The concept of a foundation promoting learning and sustainable development",
        summary: "The concept of the Digital One Foundation: promoting learning, creating opportunity and supporting sustainable development",
      },
    },
    {
      key: "company",
      planned: true,
      icon: '<path d="M4 21V8l8-5 8 5v13M9 21v-6h6v6M8 11h2M14 11h2"/>',
      th: {
        nav: "Company",
        title: "Digital One Company",
        short: "วิสัยทัศน์และแนวทางการดำเนินธุรกิจเบื้องต้น",
        summary: "วิสัยทัศน์และแนวทางการดำเนินธุรกิจเบื้องต้นของบริษัท",
      },
      en: {
        nav: "Company",
        title: "Digital One Company",
        short: "The company's vision and initial business direction",
        summary: "The company's vision and initial business direction",
      },
    },
  ],

  ui: {
    th: {
      tagline: "Knowledge • Research • A Better Tomorrow",
      home: "หน้าแรก",
      contact: "ติดต่อเรา",
      menu: "เมนู",
      langSwitch: "EN",
      explore: "สำรวจเส้นทางของเรา",
      readVision: "อ่านวิสัยทัศน์",
      journeyTitle: "เส้นทางของ Digital One OES",
      journeySub: "ห้าหัวข้อหลัก ตั้งแต่วิสัยทัศน์ไปจนถึงแนวทางในอนาคต",
      plannedBadge: "อยู่ระหว่างการวางแผน",
      researchTitle: "ประเด็นการติดตามระบบการเงินโลก",
      researchText: "การค้นคว้าและวิจัยพัฒนาการของระบบการเงินดิจิทัลในระดับโลกและในประเทศไทย",
      researchLink: "ดูงานวิจัยทั้งหมด",
      chips: ["CBDC", "BIS", "IMF", "เงินบาทดิจิทัล", "โครงสร้างพื้นฐานทางการเงินดิจิทัล", "เทคโนโลยีบล็อกเชน"],
      planned: "อยู่ระหว่างการวางแผนและยังมิได้เริ่มดำเนินการ เนื้อหาในหน้านี้เป็นการนำเสนอแนวคิดและแนวทางเบื้องต้นเท่านั้น",
      disclaimer: "เว็บไซต์นี้จัดทำขึ้นเพื่อวัตถุประสงค์ในการให้ข้อมูลและการศึกษาเท่านั้น มิใช่คำแนะนำหรือการชักชวนให้ลงทุน การกล่าวถึงองค์กรหรือหน่วยงานใด ๆ เป็นการอ้างอิงเพื่อการศึกษา และมิได้หมายความถึงการรับรองหรือความร่วมมือแต่อย่างใด",
    },
    en: {
      tagline: "Knowledge • Research • A Better Tomorrow",
      home: "Home",
      contact: "Contact",
      menu: "Menu",
      langSwitch: "ไทย",
      explore: "Explore our journey",
      readVision: "Read our vision",
      journeyTitle: "The Digital One OES Journey",
      journeySub: "Five core areas, from our vision to our future direction",
      plannedBadge: "At the planning stage",
      researchTitle: "Areas of Global Financial System Research",
      researchText: "Research into the development of digital financial systems, both globally and in Thailand",
      researchLink: "View all research",
      chips: ["CBDC", "BIS", "IMF", "Digital Baht", "Digital financial infrastructure", "Blockchain technology"],
      planned: "This initiative is at the planning stage and has not yet commenced operations. The content of this page presents the concept and initial direction only.",
      disclaimer: "This website is for information and education only. It is not investment advice or a solicitation to invest. References to any organisation are for educational purposes and do not imply endorsement or partnership.",
    },
  },
};
