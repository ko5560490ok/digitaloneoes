---
key: research
wide: true
---
{% from "art/icons.njk" import icon %}
{% from "art/research.njk" import src, addr %}

<section class="rs-intro">
<p class="rs-en">RESEARCH &amp; GLOBAL FINANCIAL SYSTEM</p>
<h2>งานวิจัยและระบบการเงินโลก</h2>
<p class="story-num">บทนำ</p>
<p>หน้านี้จัดทำขึ้นเพื่อรวบรวมองค์ความรู้ งานวิจัย เอกสารทางวิชาการ และแหล่งข้อมูลจากหน่วยงานด้านการเงินทั้งในระดับนานาชาติและประเทศไทย โดยมุ่งศึกษาพัฒนาการของระบบการเงินโลก เทคโนโลยีทางการเงิน สกุลเงินดิจิทัลของธนาคารกลาง (CBDC) ระบบการชำระเงินระหว่างประเทศ และโครงสร้างพื้นฐานทางการเงินดิจิทัล</p>
<p class="callout">เนื้อหานี้เป็นพื้นที่สำหรับการศึกษาและตรวจสอบข้อมูลจากแหล่งอ้างอิงโดยตรง ไม่ได้มีวัตถุประสงค์เพื่อสนับสนุนหรือยืนยันโครงการ สินทรัพย์ดิจิทัล หรือระบบการเงินใดระบบหนึ่งเป็นการเฉพาะ</p>
</section>

<nav class="toc" aria-label="สารบัญ">
<a href="#s1"><b>01</b>สถาบันการเงินระหว่างประเทศ</a>
<a href="#s2"><b>02</b>CBDC</a>
<a href="#s3"><b>03</b>การชำระเงินข้ามพรมแดน</a>
<a href="#s4"><b>04</b>ธนาคารแห่งประเทศไทย</a>
<a href="#s5"><b>05</b>บล็อกเชนและกระเป๋าเงิน</a>
<a href="#s6"><b>06</b>กฎหมายและการกำกับดูแล</a>
<a href="#s7"><b>07</b>Tokenization และ RWA</a>
<a href="#s8"><b>08</b>Stablecoin</a>
<a href="#s9"><b>09</b>การเชื่อมโยงระบบการเงิน</a>
<a href="#s10"><b>10</b>อนาคตของระบบการเงินโลก</a>
<a href="#s11"><b>11</b>แนวทางการวิจัย</a>
<a href="#s12" class="toc-gold"><b>12</b>DSP Pool และ DealShaker</a>
</nav>

<section class="rs" id="s1">
<header class="rs-head"><span class="rs-num">01</span><div><p class="rs-en">INTERNATIONAL FINANCIAL INSTITUTIONS</p><h2>สถาบันการเงินระหว่างประเทศและองค์กรเศรษฐกิจโลก</h2></div></header>
<p>รวบรวมหน่วยงานสำคัญที่มีบทบาทในการศึกษา กำหนดแนวทาง พัฒนา และติดตามการเปลี่ยนแปลงของระบบการเงินโลก รวมถึงเทคโนโลยีทางการเงินและสกุลเงินดิจิทัล</p>
<div class="cards">
<article class="card"><span class="badge">BIS</span><h3>1.1 Bank for International Settlements (BIS)</h3><p>ธนาคารเพื่อการชำระหนี้ระหว่างประเทศ เป็นองค์กรความร่วมมือของธนาคารกลางจากหลายประเทศ มีบทบาทสำคัญในการส่งเสริมความร่วมมือด้านการเงินและเสถียรภาพของระบบการเงินโลก</p><p class="label">แหล่งข้อมูล</p><ul class="src">
{{ src("BIS Official Website", "https://www.bis.org/") }}
{{ src("BIS Innovation Hub", "https://www.bis.org/about/bisih.htm") }}
{{ src("BIS Research", "https://www.bis.org/list/research/index.htm") }}
{{ src("BIS CBDC", "https://www.bis.org/topic/cbdc.htm") }}
{{ src("BIS Statistics", "https://www.bis.org/statistics/") }}
</ul></article>
<article class="card"><span class="badge">IMF</span><h3>1.2 International Monetary Fund (IMF)</h3><p>กองทุนการเงินระหว่างประเทศ มีบทบาทด้านเสถียรภาพทางการเงิน เศรษฐกิจมหภาค ความร่วมมือทางการเงินระหว่างประเทศ และการศึกษาผลกระทบจากเทคโนโลยีทางการเงิน</p><p class="label">แหล่งข้อมูล</p><ul class="src">
{{ src("IMF Official Website", "https://www.imf.org/") }}
{{ src("IMF Digital Money", "https://www.imf.org/en/Topics/fintech") }}
{{ src("IMF CBDC Virtual Handbook", "https://www.imf.org/en/Topics/fintech/central-bank-digital-currency") }}
{{ src("IMF FinTech Notes", "https://www.imf.org/en/Publications/fintech-notes") }}
{{ src("IMF Central Bank Digital Currencies: 4 Questions and Answers", "https://www.imf.org/en/blogs/articles/2019/12/12/central-bank-digital-currencies-4-questions-and-answers") }}
</ul></article>
<article class="card"><span class="badge">ECB</span><h3>1.3 European Central Bank (ECB)</h3><p>ธนาคารกลางยุโรป มีบทบาทในการกำหนดนโยบายการเงินของกลุ่มประเทศที่ใช้เงินยูโร และศึกษาแนวทางการพัฒนาเงินยูโรดิจิทัล (Digital Euro)</p><p class="label">แหล่งข้อมูล</p><ul class="src">
{{ src("ECB Official Website", "https://www.ecb.europa.eu/") }}
{{ src("Digital Euro", "https://www.ecb.europa.eu/euro/digital_euro/html/index.en.html") }}
{{ src("Digital Euro FAQs", "https://www.ecb.europa.eu/euro/digital_euro/faqs/html/index.en.html") }}
</ul></article>
<article class="card"><span class="badge">WB</span><h3>1.4 World Bank</h3><p>ธนาคารโลก สนับสนุนการพัฒนาเศรษฐกิจและระบบการเงินในระดับนานาชาติ รวมถึงการศึกษาเทคโนโลยีทางการเงินและ CBDC</p><p class="label">แหล่งข้อมูล</p><ul class="src">
{{ src("World Bank Official Website", "https://www.worldbank.org/") }}
{{ src("Central Bank Digital Currency: A Payments Perspective", "https://documents1.worldbank.org/curated/en/965451638867832702/pdf/Central-Bank-Digital-Currency-A-Payments-Perspective.pdf") }}
</ul></article>
<article class="card"><span class="badge">FED</span><h3>1.5 Federal Reserve (FED)</h3><p>ธนาคารกลางสหรัฐอเมริกา เป็นหน่วยงานสำคัญในการดำเนินนโยบายการเงินและดูแลเสถียรภาพของระบบการเงินสหรัฐฯ</p><p class="label">แหล่งข้อมูล</p><ul class="src">
{{ src("Federal Reserve", "https://www.federalreserve.gov/") }}
</ul></article>
<article class="card"><span class="badge">BOE</span><h3>1.6 Bank of England (BOE)</h3><p>ธนาคารกลางแห่งสหราชอาณาจักร มีการศึกษาและพัฒนาแนวคิดเกี่ยวกับเงินดิจิทัลของธนาคารกลางและระบบการชำระเงินในอนาคต</p><p class="label">แหล่งข้อมูล</p><ul class="src">
{{ src("Bank of England", "https://www.bankofengland.co.uk/") }}
</ul></article>
<article class="card"><span class="badge">BOJ</span><h3>1.7 Bank of Japan (BOJ)</h3><p>ธนาคารกลางญี่ปุ่น มีการศึกษาและทดลองเกี่ยวกับ CBDC และการพัฒนาระบบการเงินดิจิทัล</p><p class="label">แหล่งข้อมูล</p><ul class="src">
{{ src("Bank of Japan", "https://www.boj.or.jp/en/") }}
</ul></article>
<article class="card"><span class="badge">FSB</span><h3>1.8 Financial Stability Board (FSB)</h3><p>คณะกรรมการเสถียรภาพทางการเงิน ทำหน้าที่ติดตามและเสนอแนวทางเกี่ยวกับความเสี่ยงและเสถียรภาพของระบบการเงินโลก รวมถึงสินทรัพย์ดิจิทัลและเทคโนโลยีทางการเงิน</p><p class="label">แหล่งข้อมูล</p><ul class="src">
{{ src("FSB Official Website", "https://www.fsb.org/") }}
</ul></article>
</div>
</section>

<section class="rs" id="s2">
<header class="rs-head"><span class="rs-num">02</span><div><p class="rs-en">CENTRAL BANK DIGITAL CURRENCY (CBDC)</p><h2>สกุลเงินดิจิทัลของธนาคารกลาง</h2></div></header>
<p class="pull">CBDC ย่อมาจาก Central Bank Digital Currency หมายถึง เงินในรูปแบบดิจิทัลที่ออกโดยธนาคารกลางของประเทศนั้น ๆ และเป็นหนี้สินโดยตรงของธนาคารกลาง</p>
<p>CBDC เป็นหนึ่งในแนวทางที่ธนาคารกลางทั่วโลกศึกษาและทดลอง เพื่อพัฒนาระบบการชำระเงิน เพิ่มประสิทธิภาพในการโอนเงิน และรองรับการเปลี่ยนแปลงของระบบการเงินในยุคดิจิทัล</p>
<p>การศึกษา CBDC สามารถแบ่งตามกลุ่มผู้ใช้งานและลักษณะของระบบได้หลายรูปแบบ โดยรูปแบบที่มักถูกกล่าวถึง ได้แก่ Retail CBDC, Wholesale CBDC และ Synthetic CBDC</p>
<p>อย่างไรก็ตาม ทั้งสามคำนี้ไม่ได้เป็นการแบ่งประเภทที่มีสถานะทางกฎหมายเหมือนกันทั้งหมด โดยเฉพาะ Synthetic CBDC ซึ่งมีความแตกต่างด้านผู้ออกเงินและความรับผิดชอบต่อผู้ถือเงิน</p>
<p class="label">แหล่งข้อมูลหลัก</p>
<ul class="src src-row">
{{ src("BIS – CBDC", "https://www.bis.org/topic/cbdc.htm") }}
{{ src("IMF – CBDC Virtual Handbook", "https://www.imf.org/en/Topics/fintech/central-bank-digital-currency") }}
{{ src("World Bank – CBDC: A Payments Perspective", "https://documents1.worldbank.org/curated/en/965451638867832702/pdf/Central-Bank-Digital-Currency-A-Payments-Perspective.pdf") }}
</ul>
<h3 class="rs-sub">2.1 ภาพรวมรูปแบบของ CBDC</h3>
<p>การศึกษาสกุลเงินดิจิทัลของธนาคารกลางสามารถพิจารณาได้จากกลุ่มผู้ใช้งานและโครงสร้างการออกเงิน โดยมีคำศัพท์สำคัญที่ควรทำความเข้าใจ ได้แก่</p>
<div class="models">
<a class="model" href="#r-cbdc">{{ icon("people", 34) }}<b>R-CBDC</b><span class="model-en">Retail CBDC</span><span>เงินดิจิทัลของธนาคารกลางสำหรับประชาชนและภาคธุรกิจทั่วไป</span></a>
<a class="model" href="#w-cbdc">{{ icon("bank", 34) }}<b>W-CBDC</b><span class="model-en">Wholesale CBDC</span><span>เงินดิจิทัลของธนาคารกลางสำหรับสถาบันการเงินและธุรกรรมระหว่างผู้ให้บริการทางการเงิน</span></a>
<a class="model model-alt" href="#s-cbdc">{{ icon("layers", 34) }}<b>S-CBDC</b><span class="model-en">Synthetic CBDC</span><span>แนวคิดเงินดิจิทัลที่เอกชนเป็นผู้ออกและมีเงินสำรองของธนาคารกลางรองรับ โดยมีรายละเอียดด้านความรับผิดและโครงสร้างแตกต่างจาก CBDC ที่ธนาคารกลางออกโดยตรง</span></a>
</div>

<div class="detail" id="r-cbdc">
<h3 class="rs-sub">2.2 R-CBDC (Retail Central Bank Digital Currency)</h3>
<p class="rs-tag">เงินดิจิทัลของธนาคารกลางสำหรับประชาชน</p>
<p>R-CBDC คือเงินดิจิทัลที่ออกโดยธนาคารกลางเพื่อให้ประชาชนและภาคธุรกิจสามารถใช้ชำระค่าสินค้าและบริการ หรือทำธุรกรรมทางการเงินในชีวิตประจำวันได้</p>
<p>แนวคิดสำคัญของ R-CBDC คือการนำเงินของธนาคารกลางมาอยู่ในรูปแบบดิจิทัล เพื่อให้ประชาชนสามารถเข้าถึงเงินที่เป็นหนี้สินโดยตรงของธนาคารกลางได้ ไม่ใช่เพียงเงินฝากที่เป็นหนี้สินของธนาคารพาณิชย์</p>
<div class="cols">
<div><p class="label">ประเด็นที่ควรศึกษา</p><ul class="check"><li>รูปแบบการใช้งานของประชาชน</li><li>ระบบกระเป๋าเงินดิจิทัล (Digital Wallet)</li><li>การชำระเงินระหว่างบุคคลและร้านค้า</li><li>ความเป็นส่วนตัวและการคุ้มครองข้อมูล</li><li>ความปลอดภัยของระบบ</li><li>ผลกระทบต่อธนาคารพาณิชย์และระบบการเงิน</li><li>การเชื่อมต่อกับระบบการชำระเงินเดิม</li></ul></div>
<div><p class="label">ตัวอย่างการศึกษา</p><ul class="check"><li>โครงการ Retail CBDC ของธนาคารกลางแต่ละประเทศ</li><li>การทดลองใช้งานเงินดิจิทัลสำหรับประชาชน</li><li>การออกแบบระบบ Digital Wallet และการชำระเงิน</li></ul>
<p class="label">แหล่งข้อมูล</p><ul class="src">
{{ src("BIS – CBDC", "https://www.bis.org/topic/cbdc.htm") }}
{{ src("IMF – CBDC Virtual Handbook", "https://www.imf.org/en/Topics/fintech/central-bank-digital-currency") }}
{{ src("BIS – Retail CBDC Legal Aspects", "https://www.bis.org/publications/central-bank-digital-currencies-legal-aspects-retail-cbdcs") }}
</ul></div>
</div>
</div>

<div class="detail" id="w-cbdc">
<h3 class="rs-sub">2.3 W-CBDC (Wholesale Central Bank Digital Currency)</h3>
<p class="rs-tag">เงินดิจิทัลของธนาคารกลางสำหรับสถาบันการเงิน</p>
<p>W-CBDC คือเงินดิจิทัลของธนาคารกลางที่ออกแบบมาเพื่อใช้ในธุรกรรมระหว่างสถาบันการเงินและผู้ให้บริการทางการเงินที่มีสิทธิ์เข้าถึงระบบ โดยมีเป้าหมายเพื่อเพิ่มประสิทธิภาพของการชำระเงินและการชำระดุลระหว่างสถาบันการเงิน</p>
<p>W-CBDC มีความสำคัญต่อการพัฒนาโครงสร้างพื้นฐานทางการเงิน เนื่องจากธุรกรรมระหว่างธนาคารและสถาบันการเงินมีความซับซ้อน ทั้งในด้านการโอนเงิน การชำระดุล การจัดการสภาพคล่อง และการชำระเงินข้ามประเทศ</p>
<p class="label">ประเด็นที่ควรศึกษา</p>
<ul class="check check-2"><li>การชำระดุลระหว่างสถาบันการเงิน (Interbank Settlement)</li><li>การชำระเงินแบบทันทีและการชำระดุลขั้นสุดท้าย (Settlement Finality)</li><li>การบริหารสภาพคล่องระหว่างสถาบันการเงิน</li><li>การชำระเงินข้ามพรมแดน (Cross-border Payments)</li><li>การใช้เทคโนโลยี Distributed Ledger Technology (DLT)</li><li>การเชื่อมต่อกับระบบการเงินและระบบชำระเงินระหว่างประเทศ</li><li>การใช้ Tokenization กับเงินและสินทรัพย์ทางการเงิน</li></ul>
<p class="label">ตัวอย่างโครงการและการศึกษา</p>
<div class="projects">
<article class="project"><div class="project-top"><h4>Project mBridge</h4><span class="status status-done">MVP 2024 · เสร็จสิ้นแล้ว</span></div><p>โครงการทดลองพัฒนาระบบการชำระเงินข้ามประเทศด้วย CBDC สำหรับธุรกรรมระหว่างสถาบันการเงิน โดยมีธนาคารกลางและหน่วยงานที่เกี่ยวข้องจากหลายประเทศเข้าร่วม รวมถึงธนาคารแห่งประเทศไทย</p><p>โครงการนี้พัฒนาไปถึงขั้น Minimum Viable Product (MVP) ในปี 2024 และ BIS ระบุสถานะโครงการว่าเสร็จสิ้นแล้ว จึงควรศึกษาในฐานะโครงการทดลองและพัฒนาระบบ ไม่ใช่ระบบที่กำลังเปิดให้บริการทั่วไปในปัจจุบัน</p><ul class="src">
{{ src("BIS – Project mBridge", "https://www.bis.org/about/bisih/topics/cbdc/mcbdc_bridge.htm") }}
{{ src("BIS Innovation Hub", "https://www.bis.org/about/bisih.htm") }}
</ul></article>
<article class="project"><div class="project-top"><h4>Project Inthanon</h4><span class="status">ธนาคารแห่งประเทศไทย</span></div><p>โครงการศึกษาการใช้ Wholesale CBDC ของธนาคารแห่งประเทศไทย เพื่อพัฒนาประสิทธิภาพการโอนเงินและการชำระดุลระหว่างสถาบันการเงิน</p><ul class="src">
{{ src("ธนาคารแห่งประเทศไทย – CBDC", "https://www.bot.or.th/th/financial-innovation/digital-finance/central-bank-digital-currency-tokenization-emerging-payment-technologies/central-bank-digital-currency.html") }}
</ul></article>
</div>
<p class="label">ประเด็นสำคัญในการศึกษา W-CBDC</p>
<p class="callout">W-CBDC เป็นหัวข้อสำคัญในการทำความเข้าใจโครงสร้างพื้นฐานทางการเงินระดับสถาบัน โดยเฉพาะการชำระดุล การบริหารสภาพคล่อง และการเชื่อมต่อระบบการเงินระหว่างประเทศ ซึ่งเป็นประเด็นที่ควรศึกษาโดยอาศัยเอกสารทางการ งานวิจัย และหลักฐานจากโครงการทดลองต่าง ๆ</p>
</div>

<div class="detail detail-alt" id="s-cbdc">
<h3 class="rs-sub">2.4 S-CBDC (Synthetic Central Bank Digital Currency)</h3>
<p class="rs-tag">เงินดิจิทัลที่ออกโดยภาคเอกชนและมีเงินสำรองธนาคารกลางรองรับ</p>
<p>S-CBDC เป็นแนวคิดเกี่ยวกับเงินดิจิทัลที่ออกโดยภาคเอกชนหรือสถาบันการเงินที่ได้รับอนุญาต โดยมีเงินสำรองที่ถืออยู่กับธนาคารกลางรองรับตามโครงสร้างที่กำหนด</p>
<p>รูปแบบนี้แตกต่างจาก CBDC ทั่วไป เพราะผู้ใช้งานถือสิทธิเรียกร้องต่อผู้ออกเงินภาคเอกชน ไม่ใช่ต่อธนาคารกลางโดยตรง แม้เงินสำรองจะเชื่อมโยงกับระบบของธนาคารกลางก็ตาม</p>
<div class="cols">
<div><p class="label">ประเด็นที่ควรศึกษา</p><ul class="check"><li>โครงสร้างการออกเงินดิจิทัลโดยภาคเอกชน</li><li>การถือครองและบริหารเงินสำรองกับธนาคารกลาง</li><li>บทบาทของธนาคารกลางและผู้ให้บริการเอกชน</li><li>กฎระเบียบและการกำกับดูแลผู้ออกเงิน</li><li>ความเสี่ยงด้านสภาพคล่องและความมั่นคงของระบบ</li><li>ความแตกต่างระหว่าง S-CBDC, Stablecoin และ CBDC ที่ออกโดยธนาคารกลางโดยตรง</li></ul></div>
<div><p class="label">แหล่งข้อมูล</p><ul class="src">
{{ src("IMF – Central Bank Digital Currencies: 4 Questions and Answers", "https://www.imf.org/en/blogs/articles/2019/12/12/central-bank-digital-currencies-4-questions-and-answers") }}
{{ src("IMF – Tokenized Finance (2026)", "https://www.elibrary.imf.org/view/journals/068/2026/001/article-A001-en.xml") }}
{{ src("IMF – Legal Aspects of CBDC (2025)", "https://www.imf.org/-/media/files/publications/ftn063/2025/english/ftnea2025006.pdf") }}
</ul></div>
</div>
<p class="notice"><strong>หมายเหตุในการศึกษา:</strong> S-CBDC เป็นแนวคิดที่มีการศึกษาในเชิงนโยบายและโครงสร้างทางการเงิน ไม่ควรถือว่าเป็น CBDC ประเภทเดียวกับ Retail และ Wholesale โดยอัตโนมัติ และการกล่าวถึงแนวคิดนี้ไม่ได้หมายความว่าสินทรัพย์ดิจิทัลหรือโครงการใดเป็น S-CBDC โดยปราศจากหลักฐานยืนยัน</p>
</div>

<div class="detail">
<h3 class="rs-sub">2.5 CHINA'S CBDC DEVELOPMENT: FROM RESEARCH TO E-CNY</h3>
<p class="rs-tag">พัฒนาการ CBDC ของประเทศจีน: จากการศึกษาวิจัยสู่ e-CNY</p>
<p>ประเทศจีนเป็นหนึ่งในประเทศที่เริ่มศึกษาความเป็นไปได้ในการพัฒนาสกุลเงินดิจิทัลของธนาคารกลาง (CBDC) ตั้งแต่ปี 2014 โดยธนาคารกลางจีน (People's Bank of China: PBOC) ได้จัดตั้งคณะทำงานเพื่อศึกษารูปแบบการออกเงินดิจิทัลของรัฐ เทคโนโลยี และแนวทางการดำเนินงาน</p>
<p>พัฒนาการสำคัญแบ่งออกเป็นช่วงเวลาดังนี้</p>
<ol class="timeline">
<li><span class="tl-dot"></span><span class="tl-year">2014</span><span class="tl-text">PBOC เริ่มจัดตั้งคณะทำงานเพื่อศึกษาความเป็นไปได้ของเงินดิจิทัลที่ออกโดยธนาคารกลาง</span></li>
<li><span class="tl-dot"></span><span class="tl-year">2016</span><span class="tl-text">จัดตั้ง Digital Currency Research Institute และพัฒนาต้นแบบเงินดิจิทัลรุ่นแรก</span></li>
<li><span class="tl-dot"></span><span class="tl-year">2017</span><span class="tl-text">เริ่มดำเนินงานวิจัยและพัฒนาร่วมกับสถาบันการเงินและหน่วยงานที่เกี่ยวข้อง</span></li>
<li><span class="tl-dot"></span><span class="tl-year">2019–2020</span><span class="tl-text">เริ่มเข้าสู่ระยะทดลองใช้งาน CBDC ในพื้นที่นำร่องของประเทศจีน</span></li>
<li><span class="tl-dot tl-dot-gold"></span><span class="tl-year">2022 เป็นต้นมา</span><span class="tl-text">ขยายการใช้งานและพัฒนาระบบ e-CNY หรือ Digital Yuan ในรูปแบบต่าง ๆ</span></li>
</ol>
<p>กรณีศึกษาของจีนแสดงให้เห็นถึงกระบวนการพัฒนา CBDC ตั้งแต่การศึกษาวิจัย การออกแบบระบบ การพัฒนาต้นแบบ ไปจนถึงการทดลองใช้งานจริง โดย e-CNY เป็นเงินดิจิทัลที่ออกโดยธนาคารกลางจีน ไม่ใช่สกุลเงินดิจิทัลที่ออกโดยบริษัทเอกชน</p>
<p class="label">แหล่งข้อมูลอ้างอิง</p>
<ul class="src src-row">
{{ src("IMF – A Guide to Central Bank Digital Currency Project Management", "https://www.imf.org/en/Publications/fintech-notes/Issues/2023/10/26/Thinking-Like-a-CBDC-Project-Manager-539717") }}
{{ src("People's Bank of China – Progress on Research and Development of E-CNY in China", "https://en.wikisource.org/wiki/Progress_on_Research_and_Development_of_E-CNY_in_China") }}
{{ src("World Economic Forum – Central Bank Digital Currency Global Interoperability Principles", "https://www3.weforum.org/docs/WEF_Central_Bank_Digital_Currency_Global_Interoperability_Principles_2023.pdf") }}
</ul>
</div>
</section>

<section class="rs" id="s3">
<header class="rs-head"><span class="rs-num">03</span><div><p class="rs-en">INTERNATIONAL PAYMENT SYSTEMS AND CROSS-BORDER SETTLEMENT</p><h2>ระบบการชำระเงินระหว่างประเทศและการชำระดุลข้ามพรมแดน</h2></div></header>
<p>ระบบการชำระเงินระหว่างประเทศเป็นโครงสร้างพื้นฐานสำคัญของเศรษฐกิจโลก เชื่อมโยงธนาคาร สถาบันการเงิน และผู้ให้บริการชำระเงินจากหลายประเทศ เพื่อรองรับการโอนเงิน การค้า และธุรกรรมระหว่างประเทศ</p>
<div class="figure">{% include "art/crossborder.njk" %}</div>
<p class="label">ประเด็นที่ควรศึกษา</p>
<ul class="tiles">
<li>{{ icon("crossborder") }}<span>ระบบการชำระเงินระหว่างประเทศ (International Payment Systems)</span></li>
<li>{{ icon("settle") }}<span>การชำระดุลระหว่างประเทศ (Cross-border Settlement)</span></li>
<li>{{ icon("bank") }}<span>ระบบธนาคารตัวแทน (Correspondent Banking)</span></li>
<li>{{ icon("coin") }}<span>การแลกเปลี่ยนเงินตราต่างประเทศ (Foreign Exchange)</span></li>
<li>{{ icon("link") }}<span>การเชื่อมต่อระบบชำระเงินของแต่ละประเทศ (Payment System Interoperability)</span></li>
<li>{{ icon("shield") }}<span>การบริหารสภาพคล่องและความเสี่ยงในการชำระเงิน</span></li>
</ul>
<h3 class="rs-sub">3.1 โครงการและโครงสร้างพื้นฐานที่เกี่ยวข้อง</h3>
<div class="projects">
<article class="project"><div class="project-top"><h4>Project mBridge</h4><span class="status">Wholesale CBDC</span></div><p>โครงการทดลองระบบชำระเงินข้ามประเทศด้วย Wholesale CBDC ซึ่งศึกษาการโอนและชำระดุลระหว่างสถาบันการเงินในหลายประเทศ</p><ul class="src">
{{ src("BIS – Project mBridge", "https://www.bis.org/about/bisih/topics/cbdc/mcbdc_bridge.htm") }}
</ul></article>
<article class="project"><div class="project-top"><h4>Project Nexus</h4><span class="status">Fast Payments</span></div><p>โครงการที่ศึกษาแนวทางเชื่อมต่อระบบชำระเงินรวดเร็วของหลายประเทศ เพื่อให้การโอนเงินข้ามประเทศทำได้สะดวกและมีประสิทธิภาพมากขึ้น</p><ul class="src">
{{ src("BIS – Project Nexus", "https://www.bis.org/about/bisih/topics/fmis/nexus.htm") }}
</ul></article>
</div>
<h3 class="rs-sub">3.2 แหล่งข้อมูลสำหรับการศึกษาเพิ่มเติม</h3>
<ul class="src src-row">
{{ src("BIS – Cross-border Payments", "https://www.bis.org/committees/cpmi/cross-border-payments/overview") }}
{{ src("BIS – Payments without Borders", "https://www.bis.org/publications/payments-without-borders") }}
{{ src("BIS – Interlinking Payment Systems", "https://www.bis.org/publications/interlinking-payment-systems-and-role-application-programming-interfaces-framework-cross-border-payments") }}
{{ src("Bank of England – Cross-border Payments", "https://www.bankofengland.co.uk/payment-and-settlement/cross-border-payments") }}
</ul>
<p class="goal"><strong>เป้าหมายของการศึกษา:</strong> ทำความเข้าใจว่าระบบการเงินระหว่างประเทศเชื่อมโยงกันอย่างไร ตั้งแต่การส่งคำสั่งชำระเงิน การโอนเงิน การแลกเปลี่ยนสกุลเงิน ไปจนถึงการชำระดุลขั้นสุดท้ายระหว่างสถาบันการเงิน</p>
</section>

<section class="rs" id="s4">
<header class="rs-head"><span class="rs-num">04</span><div><p class="rs-en">DIGITAL FINANCIAL SYSTEM AND BANK OF THAILAND</p><h2>ระบบการเงินดิจิทัลและธนาคารแห่งประเทศไทย</h2></div></header>
<p>ประเทศไทยมีการพัฒนาโครงสร้างพื้นฐานทางการเงินดิจิทัลอย่างต่อเนื่อง ทั้งระบบการชำระเงิน ธนาคารดิจิทัล CBDC และเทคโนโลยีทางการเงินใหม่ ๆ โดยมีธนาคารแห่งประเทศไทย (BOT) เป็นหน่วยงานหลักในการศึกษาและกำกับดูแลในส่วนที่อยู่ภายใต้หน้าที่ของตน</p>
<div class="cards">
<article class="card"><span class="badge">BOT</span><h3>4.1 Bank of Thailand (BOT)</h3><p>ธนาคารแห่งประเทศไทยเป็นธนาคารกลางของประเทศ มีหน้าที่ดูแลเสถียรภาพทางการเงิน ระบบสถาบันการเงิน และระบบการชำระเงิน รวมถึงศึกษาและพัฒนาเทคโนโลยีทางการเงิน</p><p class="label">แหล่งข้อมูล</p><ul class="src">
{{ src("BOT Official Website", "https://www.bot.or.th/") }}
{{ src("Digital Finance", "https://www.bot.or.th/th/financial-innovation/digital-finance.html") }}
{{ src("Payment Systems Policy", "https://www.bot.or.th/en/our-roles/payment-systems/payment-systems-policy.html") }}
</ul></article>
<article class="card card-wide"><span class="badge">CBDC</span><h3>4.2 CBDC Research in Thailand</h3><p>ประเทศไทยมีการศึกษาและทดลอง CBDC ทั้งในระดับสถาบันการเงินและระดับประชาชน ได้แก่</p>
<div class="pair"><div class="pair-item">{{ icon("bank", 30) }}<b>Project Inthanon</b><span class="model-en">Wholesale CBDC</span><span>การศึกษา Wholesale CBDC เพื่อเพิ่มประสิทธิภาพการโอนเงินและชำระดุลระหว่างสถาบันการเงิน</span></div><div class="pair-item">{{ icon("people", 30) }}<b>Project Bang Khun Phrom</b><span class="model-en">Retail CBDC</span><span>การทดลอง Retail CBDC เพื่อศึกษาการใช้งานเงินดิจิทัลสำหรับประชาชนและร้านค้า</span></div></div>
<p class="callout">ธนาคารแห่งประเทศไทยรายงานผลการทดลอง Retail CBDC ในปี 2024 และระบุว่าในขณะนั้นยังไม่มีแผนออก Retail CBDC ให้ประชาชนใช้งานอย่างเป็นทางการในทันที</p><p class="label">แหล่งข้อมูล</p><ul class="src">
{{ src("BOT – Central Bank Digital Currency", "https://www.bot.or.th/th/financial-innovation/digital-finance/central-bank-digital-currency-tokenization-emerging-payment-technologies/central-bank-digital-currency.html") }}
{{ src("Retail CBDC Pilot Conclusion Report", "https://www.bot.or.th/en/financial-innovation/digital-finance/central-bank-digital-currency-tokenization-emerging-payment-technologies/_/Pilot-CBDC-2024.html") }}
</ul></article>
</div>
<h3 class="rs-sub">4.3 Digital Payment Infrastructure and Financial Technology</h3>
<p>ระบบการเงินดิจิทัลของประเทศไทยไม่ได้มีเพียง CBDC แต่ยังรวมถึงโครงสร้างพื้นฐานและเทคโนโลยีอื่น ๆ เช่น</p>
<ul class="tiles">
<li>{{ icon("phone") }}<span><b>PromptPay</b> — ระบบโอนเงินและชำระเงินด้วยหมายเลขโทรศัพท์ เลขประจำตัวประชาชน และข้อมูลที่ลงทะเบียน</span></li>
<li>{{ icon("crossborder") }}<span><b>Cross-border Payment</b> — ระบบเชื่อมโยงการชำระเงินระหว่างประเทศ</span></li>
<li>{{ icon("store") }}<span><b>PromptBiz</b> — โครงสร้างพื้นฐานทางการเงินและการชำระเงินสำหรับภาคธุรกิจ</span></li>
<li>{{ icon("blocks") }}<span><b>Tokenization และ Distributed Ledger Technology (DLT)</b></span></li>
<li>{{ icon("spark") }}<span><b>FinTech และ Regulatory Sandbox</b></span></li>
<li>{{ icon("coin") }}<span><b>Digital Asset Businesses</b> — ธุรกิจสินทรัพย์ดิจิทัลภายใต้การกำกับดูแล</span></li>
</ul>
<p class="label">แหล่งข้อมูล</p>
<ul class="src src-row">
{{ src("BOT – Digital Payment System", "https://www.bot.or.th/en/financial-innovation/digital-finance/digital-payment.html") }}
{{ src("BOT – Tokenization and Emerging Payment Technologies", "https://www.bot.or.th/en/financial-innovation/digital-finance/central-bank-digital-currency-tokenization-emerging-payment-technologies.html") }}
{{ src("SEC Thailand", "https://www.sec.or.th/") }}
</ul>
</section>

<section class="rs" id="s5">
<header class="rs-head"><span class="rs-num">05</span><div><p class="rs-en">BLOCKCHAIN, DIGITAL ASSETS AND WALLET INFRASTRUCTURE</p><h2>บล็อกเชน สินทรัพย์ดิจิทัล และโครงสร้างพื้นฐานกระเป๋าเงินดิจิทัล</h2></div></header>
<p>เทคโนโลยี Blockchain เป็นโครงสร้างพื้นฐานสำคัญของสินทรัพย์ดิจิทัล ช่วยบันทึกธุรกรรมและข้อมูลการโอนสินทรัพย์ในรูปแบบที่สามารถตรวจสอบย้อนหลังได้</p>
<p>การศึกษาหัวข้อนี้ครอบคลุมทั้งเครือข่ายบล็อกเชน Smart Contracts, Tokenization, Digital Wallet และเครื่องมือวิเคราะห์ข้อมูลบนเครือข่าย</p>
<div class="cards">
<article class="card"><span class="badge">{{ icon("blocks", 22) }}</span><h3>5.1 Blockchain Networks and Smart Contracts</h3><p class="label">ประเด็นที่ควรศึกษา</p><ul class="check"><li>Blockchain Architecture และ Distributed Ledger Technology (DLT)</li><li>Public Blockchain และ Private Blockchain</li><li>Smart Contracts</li><li>Token Standards เช่น ERC-20</li><li>Tokenization และ Digital Assets</li><li>ความปลอดภัยและการตรวจสอบธุรกรรม</li></ul><p class="label">แหล่งข้อมูล</p><ul class="src">
{{ src("Ethereum", "https://ethereum.org/") }}
{{ src("ERC-20 Standard", "https://ethereum.org/en/developers/docs/standards/tokens/erc-20/") }}
{{ src("Polygon", "https://polygon.technology/") }}
{{ src("NIST – Blockchain Networks", "https://nvlpubs.nist.gov/nistpubs/ir/2021/NIST.IR.8301.pdf") }}
</ul></article>
<article class="card"><span class="badge">{{ icon("wallet", 22) }}</span><h3>5.2 Digital Wallet Infrastructure</h3><p>กระเป๋าเงินดิจิทัลเป็นเครื่องมือสำหรับจัดเก็บและจัดการกุญแจที่ใช้ควบคุมสินทรัพย์ดิจิทัล รวมถึงการรับ ส่ง และเชื่อมต่อกับแอปพลิเคชันบน Blockchain</p><p class="label">ตัวอย่างแพลตฟอร์มสำหรับศึกษา</p><ul class="src">
{{ src("MetaMask", "https://metamask.io/") }}
{{ src("Trust Wallet", "https://trustwallet.com/") }}
{{ src("Bitget Wallet", "https://web3.bitget.com/") }}
{{ src("Phantom", "https://phantom.com/") }}
</ul></article>
<article class="card"><span class="badge">{{ icon("search", 22) }}</span><h3>5.3 Blockchain Explorers and On-chain Analytics</h3><p>เครื่องมือเหล่านี้ช่วยตรวจสอบข้อมูลธุรกรรม ที่อยู่กระเป๋าเงิน Smart Contracts และการเคลื่อนไหวของสินทรัพย์บนเครือข่าย</p><p class="label">ตัวอย่างแหล่งข้อมูล</p><ul class="src">
{{ src("PolygonScan", "https://polygonscan.com/") }}
{{ src("Etherscan", "https://etherscan.io/") }}
{{ src("DEX Screener", "https://dexscreener.com/") }}
{{ src("Birdeye", "https://birdeye.so/") }}
{{ src("DexPaprika", "https://www.dexpaprika.com/") }}
</ul></article>
<article class="card"><span class="badge">{{ icon("settle", 22) }}</span><h3>5.4 Digital Asset Trading Platforms</h3><p>แพลตฟอร์มซื้อขายสินทรัพย์ดิจิทัลสามารถแบ่งออกเป็นหลายรูปแบบ ได้แก่</p><ul class="check"><li><b>Centralized Exchange (CEX)</b> — ศูนย์ซื้อขายสินทรัพย์ดิจิทัลแบบรวมศูนย์</li><li><b>Decentralized Exchange (DEX)</b> — ระบบแลกเปลี่ยนสินทรัพย์ดิจิทัลแบบกระจายศูนย์</li><li><b>Liquidity Pools</b> — กลุ่มสภาพคล่องที่ใช้รองรับการแลกเปลี่ยนสินทรัพย์</li></ul><p class="label">ตัวอย่างแพลตฟอร์มสำหรับศึกษา</p><ul class="src">
{{ src("Uniswap", "https://app.uniswap.org/") }}
{{ src("Binance", "https://www.binance.com/") }}
{{ src("OKX", "https://www.okx.com/") }}
</ul></article>
</div>
<p class="notice"><strong>หมายเหตุ:</strong> การปรากฏของสินทรัพย์ดิจิทัลบนกระเป๋าเงินหรือเว็บไซต์ตรวจสอบข้อมูล ไม่ได้หมายความว่าแพลตฟอร์มนั้นรับรอง เป็นพันธมิตร หรือมีความร่วมมือกับโครงการดังกล่าว การมีข้อมูล Token หรือ Pool ให้ตรวจสอบก็ไม่ใช่หลักฐานยืนยันการจดทะเบียนซื้อขายใน Exchange ทุกแห่ง</p>
</section>

<section class="rs" id="s6">
<header class="rs-head"><span class="rs-num">06</span><div><p class="rs-en">DIGITAL ASSET REGULATION AND FINANCIAL OVERSIGHT</p><h2>กฎหมายสินทรัพย์ดิจิทัลและการกำกับดูแลระบบการเงิน</h2></div></header>
<p>การเติบโตของสินทรัพย์ดิจิทัลและเทคโนโลยี Blockchain ทำให้หลายประเทศพัฒนากฎหมายและหลักเกณฑ์กำกับดูแล เพื่อคุ้มครองผู้ใช้งาน ป้องกันการฟอกเงิน ลดความเสี่ยงทางการเงิน และรักษาเสถียรภาพของระบบการเงิน</p>
<div class="cards">
<article class="card"><span class="badge">{{ icon("flag", 22) }}</span><h3>6.1 Digital Asset Regulation in Thailand</h3><p>ประเทศไทยมีกฎหมายและหน่วยงานกำกับดูแลธุรกิจสินทรัพย์ดิจิทัล โดยสำนักงาน ก.ล.ต. เป็นหน่วยงานหลักในการกำกับดูแลผู้ประกอบธุรกิจที่อยู่ภายใต้กฎหมาย</p><p class="label">ประเด็นที่ควรศึกษา</p><ul class="check"><li>พระราชกำหนดการประกอบธุรกิจสินทรัพย์ดิจิทัล</li><li>การอนุญาตประกอบธุรกิจสินทรัพย์ดิจิทัล</li><li>ศูนย์ซื้อขาย นายหน้า และผู้ค้าสินทรัพย์ดิจิทัล</li><li>การคุ้มครองผู้ลงทุน</li><li>การเปิดเผยข้อมูลและการป้องกันการหลอกลวง</li></ul><p class="label">แหล่งข้อมูล</p><ul class="src">
{{ src("สำนักงาน ก.ล.ต.", "https://www.sec.or.th/") }}
{{ src("ธุรกิจสินทรัพย์ดิจิทัล", "https://www.sec.or.th/TH/Pages/Shortcut/DigitalAsset.aspx") }}
{{ src("รายชื่อผู้ประกอบธุรกิจที่ได้รับอนุญาต", "https://market.sec.or.th/LicenseCheck/Search") }}
</ul></article>
<article class="card"><span class="badge">{{ icon("law", 22) }}</span><h3>6.2 International Digital Asset Regulation</h3><p>หลายประเทศและองค์กรระหว่างประเทศมีแนวทางกำกับดูแลสินทรัพย์ดิจิทัลที่แตกต่างกัน โดยให้ความสำคัญกับการกำกับดูแลผู้ออกสินทรัพย์ ผู้ให้บริการซื้อขาย และระบบชำระเงิน</p><p class="label">แหล่งข้อมูล</p><ul class="src">
{{ src("Financial Action Task Force (FATF)", "https://www.fatf-gafi.org/") }}
{{ src("Financial Stability Board (FSB)", "https://www.fsb.org/") }}
{{ src("European Union – MiCA", "https://finance.ec.europa.eu/digital-finance/markets-crypto-assets-mica_en") }}
{{ src("US Securities and Exchange Commission", "https://www.sec.gov/") }}
</ul></article>
<article class="card"><span class="badge">{{ icon("id", 22) }}</span><h3>6.3 AML, KYC and Financial Compliance</h3><p>การป้องกันการฟอกเงินและการยืนยันตัวตนเป็นส่วนสำคัญของระบบการเงินดิจิทัล โดยเฉพาะธุรกิจที่เกี่ยวข้องกับการรับฝาก โอน แลกเปลี่ยน หรือให้บริการสินทรัพย์ดิจิทัล</p><p class="label">ประเด็นที่ควรศึกษา</p><ul class="check"><li>KYC (Know Your Customer)</li><li>AML (Anti-Money Laundering)</li><li>CFT (Countering the Financing of Terrorism)</li><li>การตรวจสอบธุรกรรมและแหล่งที่มาของเงิน</li><li>การคุ้มครองข้อมูลส่วนบุคคล</li></ul><p class="label">แหล่งข้อมูล</p><ul class="src">
{{ src("FATF – Virtual Assets", "https://www.fatf-gafi.org/en/topics/virtual-assets.html") }}
{{ src("ธนาคารแห่งประเทศไทย", "https://www.bot.or.th/") }}
{{ src("สำนักงาน ปปง.", "https://www.amlo.go.th/") }}
</ul></article>
</div>
<p class="goal"><strong>เป้าหมายของการศึกษา:</strong> ทำความเข้าใจว่ากฎหมายและมาตรฐานกำกับดูแลมีบทบาทอย่างไรต่อความน่าเชื่อถือ ความปลอดภัย และการเชื่อมโยงสินทรัพย์ดิจิทัลเข้ากับระบบการเงินในแต่ละประเทศ</p>
</section>

<section class="rs" id="s7">
<header class="rs-head"><span class="rs-num">07</span><div><p class="rs-en">TOKENIZATION AND REAL-WORLD ASSETS (RWA)</p><h2>การแปลงสินทรัพย์ให้อยู่ในรูปแบบโทเคนดิจิทัล</h2></div></header>
<div class="cols">
<div><p><b>Tokenization</b> คือกระบวนการนำสิทธิหรือมูลค่าของสินทรัพย์มาแสดงหรือจัดการในรูปแบบโทเคนบนระบบดิจิทัล โดยอาจใช้เทคโนโลยี Blockchain หรือ Distributed Ledger Technology (DLT) เป็นโครงสร้างพื้นฐาน</p></div>
<div><p><b>Real-World Assets (RWA)</b> หมายถึงสินทรัพย์ในโลกจริงที่นำมาเชื่อมโยงกับระบบโทเคนดิจิทัล เช่น พันธบัตร อสังหาริมทรัพย์ กองทุน และสินทรัพย์ทางการเงินประเภทต่าง ๆ</p></div>
</div>
<h3 class="rs-sub">7.1 ประเภทของสินทรัพย์ที่สามารถศึกษา</h3>
<ul class="tiles">
<li>{{ icon("doc") }}<span><b>Tokenized Bonds</b> — พันธบัตรในรูปแบบโทเคน</span></li>
<li>{{ icon("bank") }}<span><b>Tokenized Deposits</b> — เงินฝากธนาคารในรูปแบบโทเคน</span></li>
<li>{{ icon("chart") }}<span><b>Tokenized Funds</b> — หน่วยลงทุนในรูปแบบโทเคน</span></li>
<li>{{ icon("asset") }}<span><b>Real Estate Tokenization</b> — การแปลงสิทธิที่เกี่ยวข้องกับอสังหาริมทรัพย์เป็นโทเคน</span></li>
<li>{{ icon("layers") }}<span><b>Tokenized Securities</b> — หลักทรัพย์ในรูปแบบโทเคน</span></li>
</ul>
<h3 class="rs-sub">7.2 Financial Infrastructure and Tokenization</h3>
<p>ประเด็นสำคัญในการศึกษา ได้แก่ การออกโทเคน การโอนสิทธิ การชำระเงิน การเก็บรักษาสินทรัพย์ และการเชื่อมต่อระหว่างระบบ Blockchain กับสถาบันการเงินแบบดั้งเดิม</p>
<p>นอกจากนี้ควรศึกษาความสัมพันธ์ระหว่าง Tokenization, CBDC, Tokenized Deposits และระบบชำระเงิน เพื่อทำความเข้าใจว่าเทคโนโลยีเหล่านี้อาจทำงานร่วมกันได้อย่างไร</p>
<h3 class="rs-sub">7.3 แหล่งข้อมูลและงานวิจัย</h3>
<ul class="src src-row">
{{ src("BIS – Tokenisation", "https://www.bis.org/") }}
{{ src("IMF – Tokenized Finance", "https://www.imf.org/en/Publications") }}
{{ src("World Economic Forum – Digital Assets", "https://www.weforum.org/topics/digital-assets/") }}
{{ src("European Central Bank", "https://www.ecb.europa.eu/") }}
{{ src("Bank of Thailand – Digital Finance", "https://www.bot.or.th/th/financial-innovation/digital-finance.html") }}
</ul>
<p class="goal"><strong>เป้าหมายของการศึกษา:</strong> ตรวจสอบว่าการแปลงสินทรัพย์เป็นโทเคนสามารถเพิ่มประสิทธิภาพการชำระเงิน การโอนสิทธิ และการเชื่อมต่อระหว่างตลาดการเงินแบบดั้งเดิมกับระบบการเงินดิจิทัลได้มากน้อยเพียงใด</p>
</section>

<section class="rs" id="s8">
<header class="rs-head"><span class="rs-num">08</span><div><p class="rs-en">STABLECOINS AND DIGITAL MONEY</p><h2>สเตเบิลคอยน์และเงินดิจิทัลภาคเอกชน</h2></div></header>
<p>Stablecoin คือสินทรัพย์ดิจิทัลที่ออกแบบให้มีมูลค่าอ้างอิงหรือรักษามูลค่าให้สัมพันธ์กับสินทรัพย์อื่น เช่น เงินตราของประเทศ พันธบัตร หรือสินทรัพย์สำรองประเภทต่าง ๆ</p>
<p class="callout">Stablecoin มีบทบาทในระบบสินทรัพย์ดิจิทัล ทั้งการโอนมูลค่า การซื้อขาย และการชำระเงิน อย่างไรก็ตาม Stablecoin ไม่ใช่ CBDC เพราะผู้ออกและผู้รับผิดชอบต่อผู้ถือมีสถานะแตกต่างจากเงินที่ออกโดยธนาคารกลาง</p>
<h3 class="rs-sub">8.1 ประเภทของ Stablecoin</h3>
<div class="models">
<div class="model">{{ icon("bank", 34) }}<b>Fiat-backed</b><span class="model-en">Stablecoin</span><span>มีเงินตราหรือสินทรัพย์ทางการเงินรองรับ</span></div>
<div class="model">{{ icon("blocks", 34) }}<b>Crypto-backed</b><span class="model-en">Stablecoin</span><span>มีสินทรัพย์ดิจิทัลเป็นหลักประกัน</span></div>
<div class="model">{{ icon("chip", 34) }}<b>Algorithmic</b><span class="model-en">Stablecoin</span><span>ใช้กลไกอัลกอริทึมเพื่อรักษามูลค่า</span></div>
</div>
<div class="cols">
<div><h3 class="rs-sub">8.2 ประเด็นที่ควรศึกษา</h3><ul class="check"><li>โครงสร้างและคุณภาพของสินทรัพย์สำรอง</li><li>การออกและการไถ่ถอนโทเคน</li><li>ผู้รับผิดชอบต่อผู้ถือ Stablecoin</li><li>การตรวจสอบเงินสำรองและความโปร่งใส</li><li>การใช้ Stablecoin ในการชำระเงินข้ามประเทศ</li><li>ความเสี่ยงด้านสภาพคล่องและเสถียรภาพทางการเงิน</li><li>ความสัมพันธ์ระหว่าง Stablecoin, CBDC และ Tokenized Deposits</li></ul></div>
<div><h3 class="rs-sub">8.3 แหล่งข้อมูลสำหรับการศึกษา</h3><ul class="src">
{{ src("BIS – Stablecoins", "https://www.bis.org/") }}
{{ src("IMF – Digital Money and FinTech", "https://www.imf.org/en/Topics/fintech") }}
{{ src("Financial Stability Board", "https://www.fsb.org/") }}
{{ src("Financial Action Task Force", "https://www.fatf-gafi.org/") }}
{{ src("European Union – MiCA", "https://finance.ec.europa.eu/digital-finance/markets-crypto-assets-mica_en") }}
</ul></div>
</div>
<p class="goal"><strong>เป้าหมายของการศึกษา:</strong> ทำความเข้าใจบทบาทของเงินดิจิทัลภาคเอกชนในระบบการเงินโลก โดยพิจารณาทั้งประโยชน์ โครงสร้างเงินสำรอง ความเสี่ยง และข้อกำกับดูแล โดยไม่เหมารวมว่า Stablecoin ทุกประเภทมีคุณสมบัติหรือความมั่นคงเหมือนกัน</p>
</section>

<section class="rs" id="s9">
<header class="rs-head"><span class="rs-num">09</span><div><p class="rs-en">FINANCIAL SYSTEM INTEGRATION AND INTEROPERABILITY</p><h2>การเชื่อมโยงระบบการเงินและการทำงานร่วมกันระหว่างแพลตฟอร์ม</h2></div></header>
<p>การเปลี่ยนแปลงของระบบการเงินโลกกำลังนำไปสู่การเชื่อมโยงระหว่างธนาคาร ระบบชำระเงิน สินทรัพย์ดิจิทัล และเครือข่าย Blockchain เพื่อให้การโอนเงินและการแลกเปลี่ยนมูลค่าระหว่างระบบทำได้อย่างมีประสิทธิภาพมากขึ้น</p>
<h3 class="rs-sub">9.1 ประเด็นที่ควรศึกษา</h3>
<ul class="tiles">
<li>{{ icon("link") }}<span><b>Financial Interoperability</b> — การทำงานร่วมกันระหว่างระบบการเงิน</span></li>
<li>{{ icon("crossborder") }}<span><b>Payment Network Connectivity</b> — การเชื่อมต่อเครือข่ายการชำระเงิน</span></li>
<li>{{ icon("blocks") }}<span><b>Cross-chain Interoperability</b> — การเชื่อมโยงระหว่าง Blockchain</span></li>
<li>{{ icon("id") }}<span><b>Digital Identity</b> — ระบบยืนยันตัวตนดิจิทัล</span></li>
<li>{{ icon("refresh") }}<span><b>Liquidity Management</b> — การบริหารสภาพคล่อง</span></li>
<li>{{ icon("settle") }}<span><b>Settlement Infrastructure</b> — โครงสร้างพื้นฐานการชำระดุล</span></li>
</ul>
<h3 class="rs-sub">9.2 แหล่งข้อมูลสำหรับการศึกษา</h3>
<ul class="src src-row">
{{ src("BIS Innovation Hub", "https://www.bis.org/about/bisih.htm") }}
{{ src("BIS Cross-border Payments", "https://www.bis.org/committees/cpmi/cross-border-payments/overview") }}
{{ src("World Bank", "https://www.worldbank.org/") }}
{{ src("SWIFT", "https://www.swift.com/") }}
{{ src("Bank of Thailand", "https://www.bot.or.th/") }}
</ul>
<p class="goal"><strong>เป้าหมายของการศึกษา:</strong> ทำความเข้าใจว่าระบบธนาคาร ระบบชำระเงิน CBDC Stablecoin และ Blockchain สามารถเชื่อมต่อหรือทำงานร่วมกันได้อย่างไร รวมถึงข้อจำกัดทางเทคนิค กฎหมาย และความปลอดภัย</p>
</section>

<section class="rs" id="s10">
<header class="rs-head"><span class="rs-num">10</span><div><p class="rs-en">FUTURE OF GLOBAL FINANCIAL SYSTEM</p><h2>อนาคตของระบบการเงินโลก</h2></div></header>
<p>ระบบการเงินโลกกำลังเปลี่ยนผ่านจากโครงสร้างทางการเงินแบบดั้งเดิมไปสู่ระบบดิจิทัลมากขึ้น โดยมีเทคโนโลยี Blockchain, CBDC, Stablecoin, Tokenization และระบบชำระเงินอัตโนมัติเข้ามามีบทบาทในการพัฒนาโครงสร้างพื้นฐานทางการเงิน</p>
<h3 class="rs-sub">10.1 แนวโน้มสำคัญที่ควรศึกษา</h3>
<ul class="pillars pillars-6">
<li>{{ icon("coin", 36) }}<span>Digital Currency</span><small>การพัฒนาสกุลเงินดิจิทัล</small></li>
<li>{{ icon("bank", 36) }}<span>Central Bank Digital Currency</span><small>เงินดิจิทัลของธนาคารกลาง</small></li>
<li>{{ icon("layers", 36) }}<span>Tokenized Financial Assets</span><small>สินทรัพย์ทางการเงินในรูปแบบโทเคน</small></li>
<li>{{ icon("chip", 36) }}<span>Artificial Intelligence in Finance</span><small>การใช้ AI ในระบบการเงิน</small></li>
<li>{{ icon("refresh", 36) }}<span>Automated Payments</span><small>ระบบชำระเงินอัตโนมัติ</small></li>
<li>{{ icon("crossborder", 36) }}<span>Global Financial Connectivity</span><small>การเชื่อมโยงระบบการเงินระหว่างประเทศ</small></li>
</ul>
<h3 class="rs-sub">10.2 แหล่งข้อมูลสำหรับการศึกษา</h3>
<ul class="src src-row">
{{ src("BIS", "https://www.bis.org/") }}
{{ src("IMF", "https://www.imf.org/") }}
{{ src("World Economic Forum", "https://www.weforum.org/") }}
{{ src("World Bank", "https://www.worldbank.org/") }}
{{ src("Financial Stability Board", "https://www.fsb.org/") }}
</ul>
<p class="goal"><strong>เป้าหมายของการศึกษา:</strong> ติดตามแนวโน้มและประเมินทิศทางการเปลี่ยนแปลงของระบบการเงินโลก โดยใช้ข้อมูล งานวิจัย และหลักฐานจากหน่วยงานที่เกี่ยวข้อง เพื่อทำความเข้าใจโอกาสและความเสี่ยงของระบบการเงินในอนาคต</p>
</section>

<section class="rs" id="s11">
<header class="rs-head"><span class="rs-num">11</span><div><p class="rs-en">RESEARCH METHODOLOGY AND EVIDENCE VERIFICATION</p><h2>แนวทางการวิจัยและการตรวจสอบหลักฐาน</h2></div></header>
<p>Digital One OES ให้ความสำคัญกับการค้นคว้าข้อมูลอย่างเป็นระบบ โดยใช้เอกสารทางการ งานวิจัย และหลักฐานที่สามารถตรวจสอบย้อนกลับได้ เพื่อให้การศึกษาเกี่ยวกับระบบการเงินโลกและสินทรัพย์ดิจิทัลมีความเป็นกลางและน่าเชื่อถือ</p>
<h3 class="rs-sub">11.1 หลักการตรวจสอบข้อมูล</h3>
<div class="principles">
<div class="principle">{{ icon("doc", 32) }}<h3>Official Sources</h3><p>ตรวจสอบข้อมูลจากหน่วยงานและเอกสารต้นทาง</p></div>
<div class="principle">{{ icon("book", 32) }}<h3>Academic Research</h3><p>ใช้งานวิจัยและเอกสารทางวิชาการ</p></div>
<div class="principle">{{ icon("chip", 32) }}<h3>Technical Evidence</h3><p>ตรวจสอบข้อมูลทางเทคนิคและโครงสร้างระบบ</p></div>
<div class="principle">{{ icon("blocks", 32) }}<h3>On-chain Evidence</h3><p>ตรวจสอบธุรกรรมบน Blockchain</p></div>
<div class="principle">{{ icon("search", 32) }}<h3>Independent Verification</h3><p>เปรียบเทียบข้อมูลจากหลายแหล่ง</p></div>
<div class="principle">{{ icon("eye", 32) }}<h3>Transparency</h3><p>เปิดเผยแหล่งที่มาและข้อจำกัดของข้อมูล</p></div>
</div>
<h3 class="rs-sub">11.2 การแยกประเภทข้อมูล</h3>
<p>การนำเสนอข้อมูลจะแยกให้ชัดเจนระหว่าง</p>
<ol class="ladder">
<li><b>1</b><span>ข้อเท็จจริงที่มีเอกสารหรือหลักฐานรองรับ</span></li>
<li><b>2</b><span>ข้อกล่าวอ้างจากบุคคลหรือองค์กร</span></li>
<li><b>3</b><span>ข้อมูลที่อยู่ระหว่างการตรวจสอบ</span></li>
<li><b>4</b><span>การวิเคราะห์และข้อสังเกต</span></li>
<li><b>5</b><span>ข้อสรุปจากผลการศึกษา</span></li>
</ol>
<h3 class="rs-sub">11.3 หลักการสำคัญ</h3>
<p class="pull">เว็บไซต์จะไม่สรุปความเชื่อมโยงระหว่างโครงการ องค์กร สถาบันการเงิน หรือสินทรัพย์ดิจิทัลใด ๆ โดยปราศจากหลักฐานที่เพียงพอ และพร้อมปรับปรุงข้อสรุปเมื่อมีข้อมูลใหม่ที่ตรวจสอบได้</p>
<p class="goal"><strong>เป้าหมาย:</strong> นำเสนอความรู้และหลักฐานอย่างเป็นกลาง เปิดกว้างต่อการตรวจสอบ และยอมรับผลการศึกษาตามข้อเท็จจริง ไม่ว่าผลลัพธ์จะเป็นไปในทิศทางใด</p>
</section>

<section class="rs rs-case" id="s12">
<header class="rs-head"><span class="rs-num">12</span><div><p class="rs-en">DSP POOL และ DEALSHAKER ภายใน ONE ECOSYSTEM</p><h2>ภาพรวมของ DSP Pool, DealShaker, Digital OES และบทบาทที่อาจเกี่ยวข้องภายใน ONE Ecosystem</h2></div></header>
<p class="case-flag">{{ icon("question", 22) }}<span>อยู่ระหว่างการศึกษา — ข้อมูลในหัวข้อนี้ยังไม่ได้รับการยืนยันอย่างเป็นอิสระ</span></p>
<p>หัวข้อนี้นำเสนอการศึกษาเกี่ยวกับ DSP Pool และ DealShaker ในบริบทของ ONE Ecosystem โดยพิจารณาข้อมูลที่เปิดเผยต่อสาธารณะ รูปแบบการดำเนินงานที่มีการกล่าวถึง ธุรกรรมสินทรัพย์ดิจิทัล ข้อมูลบน Blockchain และความสัมพันธ์ที่อาจเกิดขึ้นกับองค์ประกอบอื่น ๆ ภายในระบบนิเวศ</p>
<p>เป้าหมายคือการทำความเข้าใจว่าแพลตฟอร์มและกลไกเหล่านี้อาจมีปฏิสัมพันธ์กันอย่างไร โดยแยกข้อเท็จจริงที่มีเอกสารรองรับออกจากคำกล่าวอ้าง ข้อสังเกต และประเด็นที่ยังต้องตรวจสอบเพิ่มเติม</p>

<div class="detail">
<h3 class="rs-sub">12.1 DSP Pool — ภาพรวมและโครงสร้าง</h3>
<p>DSP Pool เป็นหนึ่งในประเด็นที่อยู่ระหว่างการศึกษาวิจัยเกี่ยวกับระบบ Digital OES และบทบาทที่อาจเกี่ยวข้องกับการหมุนเวียนสินทรัพย์ดิจิทัล สภาพคล่อง และกิจกรรมที่เกี่ยวข้องกับธุรกรรมภายในระบบ</p>
<p class="label">ประเด็นที่มุ่งศึกษา ได้แก่</p>
<ul class="check check-2"><li>วัตถุประสงค์และหน้าที่ของ DSP Pool</li><li>โครงสร้างองค์กรและโครงสร้างทางเทคนิค</li><li>บทบาทของ OES และสินทรัพย์ดิจิทัลอื่น ๆ</li><li>ความสัมพันธ์ระหว่าง DSP Pool กับกระเป๋าเงินดิจิทัล</li><li>บทบาทที่อาจเกี่ยวข้องกับการบริหารสภาพคล่องและการหมุนเวียนสินทรัพย์</li><li>ความเป็นไปได้ในการเชื่อมโยงระหว่าง DSP Pool กับธุรกรรมของ DealShaker</li></ul>
<p class="callout">ปัจจุบันยังไม่มีข้อยืนยันที่ชัดเจนเกี่ยวกับชื่อเต็มหรือความหมายอย่างเป็นทางการของคำย่อ "DSP" ดังนั้น เว็บไซต์จะไม่กำหนดชื่อเต็มให้กับ DSP โดยปราศจากเอกสารหรือหลักฐานที่รองรับ</p>
</div>

<div class="detail">
<h3 class="rs-sub">12.2 DSP Pool — กลไกทางเทคนิคและหลักฐานบน Blockchain</h3>
<p>จากการศึกษาก่อนหน้านี้ พบกระเป๋าเงินบนเครือข่าย Polygon ที่เกี่ยวข้องกับชื่อ DSP Pooling Wallet</p>
<div class="evidence">
<div class="ev-box"><p class="label">ที่อยู่กระเป๋าเงิน Polygon</p>{{ addr("0xb3e42663edd83e56376201672905549fcd874817") }}</div>
<div class="ev-box"><p class="label">Authorization Address</p>{{ addr("0xB85cfa8fE6801dd77A2004836727EB58c8e883a7") }}</div>
</div>
<p>สามารถตรวจสอบข้อมูลที่อยู่ดังกล่าวผ่านบันทึกบน Blockchain และเครื่องมือติดตามที่เกี่ยวข้องได้จากลิงก์ต่อไปนี้</p>
<ul class="src src-row">
{{ src("PolygonScan – DSP Pooling Wallet", "https://polygonscan.com/address/0xb3e42663edd83e56376201672905549fcd874817") }}
{{ src("DSP Pooling Wallet", "https://dsp-pooling-wallet.netlify.app/") }}
</ul>
<p>จากการตรวจสอบข้อมูลในอดีต พบข้อสังเกตเกี่ยวกับกระเป๋าเงินและธุรกรรมที่เกี่ยวข้อง ดังนี้</p>
<div class="obs">
<div class="stat"><b>~50,893</b><span>จำนวนธุรกรรมที่บันทึกไว้ประมาณ 50,893 รายการ ณ เวลาที่ตรวจสอบก่อนหน้านี้</span></div>
<div class="locks">
<div class="lock">{{ icon("lock", 22) }}<div><b>50,000 OES</b><span>พบรายการฝาก OES จำนวน 50,000 OES เมื่อวันที่ 13 พฤษภาคม 2026 พร้อมเหตุการณ์ที่ระบุว่า "Locked" และกำหนดระยะเวลาการล็อกไปจนถึงวันที่ 13 พฤษภาคม 2027</span><div class="lock-bar"><i>13 พ.ค. 2026</i><i>13 พ.ค. 2027</i></div></div></div>
<div class="lock">{{ icon("lock", 22) }}<div><b>30,000 OES</b><span>พบรายการฝาก OES อีกจำนวน 30,000 OES เมื่อวันที่ 3 กรกฎาคม 2026 พร้อมเหตุการณ์ที่ระบุว่า "Locked" และกำหนดระยะเวลาการล็อกไปจนถึงวันที่ 3 กรกฎาคม 2027</span><div class="lock-bar"><i>3 ก.ค. 2026</i><i>3 ก.ค. 2027</i></div></div></div>
</div>
</div>
<ul class="check"><li>พบธุรกรรมโอนออกที่เกี่ยวข้องกับกระเป๋าเงินอื่นและที่อยู่ที่เกี่ยวข้องกับ Pool</li><li>พบโครงสร้าง Smart Contract ที่ระบุว่าเป็น "ERC1967Proxy"</li><li>นอกจากนี้ ยังพบที่อยู่ Authorization Address ที่เกี่ยวข้องกับการตรวจสอบก่อนหน้านี้ (แสดงไว้ด้านบน)</li></ul>
<p>ข้อมูลเหล่านี้เป็นหลักฐานทางเทคนิคสำหรับการศึกษาต่อไป อย่างไรก็ตาม ยังไม่สามารถใช้ยืนยันได้โดยลำพังว่า DSP Pool มี OES อยู่ทั้งหมดเท่าใด ใครเป็นผู้ควบคุมระบบในขั้นสุดท้าย มีการเคลื่อนย้ายเงินทั้งหมดอย่างไร หรือมีเงื่อนไขการถอนและการแลกคืนในปัจจุบันอย่างไร</p>
<p class="label">การศึกษาจึงควรตรวจสอบประเด็นต่อไปนี้เพิ่มเติม</p>
<ul class="check check-2"><li>ธุรกรรมการฝากและถอนสินทรัพย์</li><li>เหตุการณ์การล็อกและปลดล็อกสินทรัพย์</li><li>โครงสร้าง Contract Implementation และกลไกการกำหนดสิทธิ์</li><li>ความสัมพันธ์ระหว่างกระเป๋าเงินที่ระบุกับกระเป๋าเงินอื่น ๆ</li><li>การเคลื่อนย้าย OES และ USDT0</li><li>ความเป็นไปได้ในการเชื่อมโยงกับ Liquidity Pool บน Uniswap</li><li>Transaction Hash และเส้นทางการเคลื่อนย้ายสินทรัพย์ที่สามารถตรวจสอบย้อนหลังได้</li></ul>
<p class="notice"><strong>ข้อควรระวัง:</strong> ข้อมูลธุรกรรมที่ตรวจพบในอดีตไม่ควรถูกนำเสนอเป็นยอดคงเหลือในปัจจุบัน หรือใช้ยืนยันว่ากลไกทางการเงินทั้งหมดได้รับการพิสูจน์แล้ว ธุรกรรมแต่ละรายการและการตีความต้องได้รับการตรวจสอบกับข้อมูล Blockchain ที่เกี่ยวข้องโดยอิสระอีกครั้ง</p>
</div>

<div class="detail">
<h3 class="rs-sub">12.3 DealShaker — แพลตฟอร์มและระบบนิเวศ</h3>
<p>DealShaker เป็นแพลตฟอร์มตลาดออนไลน์ที่มีความเกี่ยวข้องกับ ONE Ecosystem โดยเปิดพื้นที่ให้ร้านค้าและผู้ให้บริการนำเสนอสินค้าและบริการแก่ผู้ใช้งาน</p>
<p class="label">ประเด็นที่มุ่งศึกษา ได้แก่</p>
<ul class="check check-2"><li>รูปแบบธุรกิจและโครงสร้างการดำเนินงานของแพลตฟอร์ม</li><li>การลงทะเบียนร้านค้าและการตรวจสอบผู้ขาย</li><li>รายการสินค้าและบริการ</li><li>วิธีการชำระเงินและการใช้สินทรัพย์ดิจิทัล</li><li>บทบาทของ OES และสินทรัพย์อื่น ๆ ที่เกี่ยวข้องกับการชำระเงิน</li><li>โครงสร้างกระเป๋าเงินและกระบวนการประมวลผลธุรกรรม</li><li>ความสัมพันธ์ระหว่าง DealShaker กับองค์ประกอบอื่น ๆ ภายใน ONE Ecosystem</li></ul>
<p>จากการศึกษาข้อมูลบนเว็บไซต์ DealShaker ก่อนหน้านี้ พบว่ามีการนำเสนอข้อมูลเกี่ยวกับเครือข่ายร้านค้าระหว่างประเทศ ผู้ขายที่ผ่านการตรวจสอบ กระเป๋าเงิน และระบบการชำระเงิน อย่างไรก็ตาม ข้อมูลเหล่านี้ควรถือเป็นข้อมูลที่แพลตฟอร์มนำเสนอ จนกว่าจะได้รับการตรวจสอบยืนยันจากแหล่งข้อมูลอิสระ</p>
<div class="cols">
<div class="ev-box"><p class="label">ตัวอย่างรายการสินค้าบน DealShaker</p><p>ตัวอย่างรายการสินค้าที่เคยได้รับมาเพื่อใช้ประกอบการตรวจสอบ ได้แก่</p><ul class="src">
{{ src("กาแฟเพื่อดูแลคนรักสุขภาพ", "https://dealshaker.com/deal/kf-phex-dl-khn-rk-sukhphph-32FC744CDA") }}
</ul><p>ชื่อรายการที่ปรากฏคือ "กาแฟเพื่อดูแลคนรักสุขภาพ"</p><p>ตัวอย่างนี้สามารถใช้ศึกษารูปแบบการนำเสนอสินค้าและบริการบนแพลตฟอร์มได้ อย่างไรก็ตาม ต้องตรวจสอบข้อมูลผู้ขาย ราคาจริง สัดส่วนการชำระเงิน เงื่อนไขการจัดส่ง และการทำธุรกรรมให้เสร็จสมบูรณ์แยกจากกัน</p></div>
<div class="ev-box"><p class="label">โครงสร้างกระเป๋าเงินและระบบการชำระเงิน</p><p>จากการสนทนาก่อนหน้านี้ ยังมีการกล่าวถึงคำว่า Clearing Wallet ซึ่งอธิบายว่าเป็นกลไกกระเป๋าเงินที่มีวัตถุประสงค์เพื่อพักหรือถือครองเงินระหว่างที่คำสั่งซื้อกำลังดำเนินการให้เสร็จสมบูรณ์</p><p class="label">ประเด็นที่ต้องตรวจสอบเพิ่มเติม ได้แก่</p><ul class="check check-q"><li>Clearing Wallet เป็นองค์ประกอบอย่างเป็นทางการของ DealShaker หรือไม่</li><li>นิติบุคคลใดเป็นผู้ดำเนินงานหรือควบคุมระบบ</li><li>เงินถูกถือครองโดยผู้ให้บริการรับฝากสินทรัพย์ หรือบริหารจัดการผ่าน Smart Contract</li><li>ระบบปล่อยเงินให้ร้านค้าหลังจากชำระเงินอย่างไร</li><li>รองรับการคืนเงิน การยกเลิกคำสั่งซื้อ และการจัดการข้อพิพาทหรือไม่</li><li>OES และสินทรัพย์ดิจิทัลอื่น ๆ ถูกประมวลผลผ่านระบบอย่างไร</li></ul></div>
</div>
<p>ข้อมูลก่อนหน้านี้ยังกล่าวถึง DealShaker เวอร์ชัน 2.24 (2026) ซึ่งมีการอธิบายเกี่ยวกับโปรไฟล์ผู้ใช้งานแบบรวม กระเป๋าเงินหลายประเภท และการตรวจสอบสินค้า คุณสมบัติเหล่านี้ยังต้องได้รับการยืนยันจากเอกสารทางการของแพลตฟอร์มหรือแหล่งข้อมูลที่น่าเชื่อถืออื่น ๆ</p>
</div>

<div class="detail">
<h3 class="rs-sub">12.4 รูปแบบการชำระเงินที่มีการกล่าวถึง และความสัมพันธ์ที่อาจเกิดขึ้นระหว่าง DealShaker กับ DSP Pool</h3>
<p>หนึ่งในประเด็นสำคัญของการศึกษานี้คือรูปแบบการชำระเงินที่มีการกล่าวถึงว่า ร้านค้าอาจรับชำระเงินในสัดส่วนดังต่อไปนี้ — เงินสด 50% และ Digital OES 50%</p>
<div class="figure">{% include "art/payflow.njk" %}</div>
<p>ตามรูปแบบที่ผู้วิจัยได้รับข้อมูลมา ส่วนที่ชำระด้วย Digital OES อาจถูกโอนเข้าสู่ DSP Pool เพื่อเติมหรือสนับสนุนสภาพคล่องของ Pool</p>
<p class="label">ประเด็นนี้นำไปสู่คำถามสำหรับการศึกษาวิจัย ได้แก่</p>
<ol class="questions">
<li>รูปแบบการชำระเงินด้วยเงินสด 50% และ Digital OES 50% เป็นรูปแบบที่ DealShaker รองรับอย่างเป็นทางการหรือไม่</li>
<li>ส่วนที่ชำระด้วย Digital OES ถูกโอนเข้าสู่ DSP Pool จริงหรือไม่</li>
<li>กระเป๋าเงินใดเป็นผู้รับและบริหารจัดการสินทรัพย์ดังกล่าว</li>
<li>มีเส้นทางธุรกรรมที่เชื่อมโยงโดยตรงระหว่างการชำระเงินบน DealShaker กับ DSP Pool หรือไม่</li>
<li>การฝาก การถอน และการเคลื่อนย้ายสภาพคล่องของ OES ถูกบันทึกไว้อย่างไร</li>
<li>มีความสัมพันธ์ที่สามารถตรวจสอบได้ระหว่างธุรกรรมของร้านค้ากับกิจกรรมบน Blockchain ของ Pool หรือไม่</li>
</ol>
<p class="notice">ในปัจจุบัน รูปแบบการชำระเงินดังกล่าวยังเป็นข้อมูลที่ผู้วิจัยได้รับมาและเป็นสมมติฐานสำหรับการศึกษาต่อไป ยังไม่ควรถือว่าเป็นกลไกการดำเนินงานที่ได้รับการยืนยันอย่างเป็นอิสระ จนกว่าจะมีเอกสารทางการ บันทึกธุรกรรม และหลักฐานที่ตรวจสอบความเชื่อมโยงระหว่างกระเป๋าเงินและแพลตฟอร์มที่เกี่ยวข้องได้</p>
</div>

<div class="detail">
<h3 class="rs-sub">12.5 โครงสร้างองค์กรและบุคคลสำคัญที่เกี่ยวข้องกับ DealShaker</h3>
<p>จากการศึกษาก่อนหน้านี้ พบชื่อบุคคลและนิติบุคคลหลายรายที่ปรากฏในข้อมูลเกี่ยวกับ DealShaker และ ONE Ecosystem ซึ่งเป็นประเด็นสำคัญสำหรับการศึกษาโครงสร้างองค์กรและความสัมพันธ์ทางธุรกิจ</p>
<div class="cards">
<article class="card card-pending"><span class="badge">{{ icon("store", 22) }}</span><h3>DEALSHAKER GLOBAL PTE. LTD.</h3><p>จากข้อมูลเว็บไซต์ที่เคยตรวจสอบ พบชื่อบริษัท DEALSHAKER GLOBAL PTE. LTD. ในประเทศสิงคโปร์ โดยมีที่อยู่ที่แสดงไว้ดังนี้ 60 Paya Lebar Road, Singapore</p><p>ข้อมูลเดียวกันระบุชื่อ Nguyễn Thị Mai Lan ในตำแหน่ง "CEO – Responsible for Operation"</p><p>นอกจากนี้ จากการศึกษาข้อมูลบริษัทก่อนหน้านี้ ยังพบชื่อ Nguyễn Thị Mai Lan ที่เกี่ยวข้องกับข้อมูลผู้แทนทางกฎหมายของ ONE Ecosystem World JSC และนิติบุคคลที่เกี่ยวข้องกับ DealShaker ในประเทศเวียดนาม</p><p class="pending-note">การปรากฏของชื่อบุคคลและบริษัทเหล่านี้เป็นข้อมูลเบื้องต้นสำหรับการศึกษาโครงสร้างองค์กร อย่างไรก็ตาม ยังไม่สามารถใช้ยืนยันความเป็นเจ้าของหุ้น ผู้รับผลประโยชน์ที่แท้จริง สถานะบริษัทแม่ หรืออำนาจควบคุมสูงสุดระหว่างนิติบุคคลต่าง ๆ ได้โดยลำพัง</p></article>
<article class="card card-pending"><span class="badge">{{ icon("people", 22) }}</span><h3>Vladislav Velkov</h3><p>จากเอกสารและการนำเสนอข้อมูลก่อนหน้านี้ พบชื่อ Vladislav Velkov ที่เกี่ยวข้องกับ DealShaker ในตำแหน่งต่าง ๆ ได้แก่</p><ul class="roles"><li><b>2022</b>Global Manager</li><li><b>2023</b>Mall Director</li><li><b>2024</b>Global Director</li></ul><p>ข้อมูลก่อนหน้านี้ยังเชื่อมโยงชื่อบุคคลดังกล่าวกับกิจกรรมด้าน E-commerce และการนำเสนอเกี่ยวกับรูปแบบการชำระเงินด้วย USDT</p><p class="pending-note">ตำแหน่งเหล่านี้ควรได้รับการตรวจสอบจากเอกสารต้นทางที่มีวันที่ชัดเจน และยังไม่สามารถใช้ยืนยันสถานะกรรมการบริษัท การถือหุ้น การเป็นผู้รับผลประโยชน์ที่แท้จริง หรืออำนาจหน้าที่ในปัจจุบันภายใน DEALSHAKER GLOBAL PTE. LTD. ได้โดยลำพัง</p></article>
<article class="card card-pending"><span class="badge">{{ icon("people", 22) }}</span><h3>Ventsislav Zlatkov</h3><p>จากข้อมูลที่เคยศึกษา พบชื่อ Ventsislav Zlatkov ในตำแหน่ง CEO ของ ONE Ecosystem ในช่วงปี 2023–2024 และมีการประกาศการเปลี่ยนแปลงผู้นำในเวลาต่อมาเมื่อวันที่ 18 กุมภาพันธ์ 2025</p><p class="pending-note">บทบาทการบริหารในอดีตของบุคคลดังกล่าวมีความสำคัญต่อการศึกษาพัฒนาการของระบบนิเวศ อย่างไรก็ตาม ยังไม่สามารถใช้ยืนยันความเป็นเจ้าของหรืออำนาจควบคุม DealShaker หรือ DSP Pool ได้</p></article>
<article class="card card-pending"><span class="badge">{{ icon("people", 22) }}</span><h3>Ivan Zerkov</h3><p>จากข้อมูลที่เกี่ยวข้องกับ DealShaker ก่อนหน้านี้ พบชื่อ Ivan Zerkov ในตำแหน่ง Chief Operating Officer (COO)</p><p class="pending-note">อำนาจหน้าที่ตามกฎหมาย ตำแหน่งภายในองค์กร และความสัมพันธ์กับ DSP Pool ยังต้องได้รับการตรวจสอบจากเอกสารเพิ่มเติม</p></article>
</div>
<p class="label">ประเด็นที่ต้องศึกษาด้านโครงสร้างองค์กร</p>
<p>การศึกษาต่อไปควรมุ่งตรวจสอบประเด็นดังนี้</p>
<ul class="check check-q"><li>ประวัติการจดทะเบียนและโครงสร้างความเป็นเจ้าของของแต่ละบริษัทที่เกี่ยวข้อง</li><li>รายชื่อผู้ถือหุ้น กรรมการ และผู้รับผลประโยชน์ที่แท้จริง</li><li>ความสัมพันธ์ระหว่าง DEALSHAKER GLOBAL PTE. LTD., ONE Ecosystem World JSC และนิติบุคคลที่เกี่ยวข้องกับ DealShaker ในเวียดนาม</li><li>บทบาทและอำนาจหน้าที่ของบุคคลที่ปรากฏในเอกสารทางการของบริษัท</li><li>มีหลักฐานความสัมพันธ์ด้านการดำเนินงานหรือการเงินระหว่างนิติบุคคลเหล่านี้กับ DSP Pool หรือไม่</li></ul>
</div>

<div class="detail">
<h3 class="rs-sub">12.6 การตรวจสอบและยืนยันหลักฐานอย่างเป็นอิสระ (Independent Verification and Evidence)</h3>
<p>ความสัมพันธ์ระหว่าง DSP Pool, DealShaker, Digital OES และ ONE Ecosystem ในภาพรวม ควรได้รับการศึกษาและตรวจสอบผ่านแหล่งข้อมูลที่หลากหลายและเป็นอิสระต่อกัน</p>
<p>การศึกษาจะให้ความสำคัญกับหลักฐานประเภทต่าง ๆ ดังต่อไปนี้</p>
<div class="principles">
<div class="principle">{{ icon("doc", 32) }}<p class="principle-num">1</p><h3>เอกสารทางการ (Official Documentation)</h3><ul class="check"><li>เอกสารการจดทะเบียนบริษัทและข้อมูลนิติบุคคล</li><li>เอกสารอย่างเป็นทางการของ DealShaker</li><li>ข้อกำหนดและเงื่อนไขของแพลตฟอร์ม รวมถึงนโยบายการชำระเงิน</li><li>เอกสารและประกาศอย่างเป็นทางการของ ONE Ecosystem</li><li>White Paper และเอกสารทางเทคนิคที่เกี่ยวข้อง</li></ul></div>
<div class="principle">{{ icon("blocks", 32) }}<p class="principle-num">2</p><h3>หลักฐานบน Blockchain (Blockchain Evidence)</h3><ul class="check"><li>ข้อมูลกระเป๋าเงินบนเครือข่าย Polygon</li><li>เหตุการณ์ที่บันทึกไว้ใน Smart Contract</li><li>Transaction Hash</li><li>รายการโอนสินทรัพย์ดิจิทัล</li><li>กิจกรรมของ Liquidity Pool</li><li>เส้นทางธุรกรรมระหว่างกระเป๋าเงินต่าง ๆ</li></ul></div>
<div class="principle">{{ icon("store", 32) }}<p class="principle-num">3</p><h3>หลักฐานจากแพลตฟอร์มและร้านค้า (Platform and Merchant Evidence)</h3><ul class="check"><li>รายการสินค้าและบริการบน DealShaker</li><li>เงื่อนไขการชำระเงินของร้านค้า</li><li>ขั้นตอนการสั่งซื้อและการชำระบัญชี</li><li>เอกสารเกี่ยวกับ Clearing Wallet</li><li>หลักฐานการชำระเงินจริงและการดำเนินธุรกรรมจนเสร็จสมบูรณ์</li></ul></div>
<div class="principle">{{ icon("people", 32) }}<p class="principle-num">4</p><h3>หลักฐานด้านองค์กรและการดำเนินงาน (Corporate and Operational Evidence)</h3><ul class="check"><li>เอกสารการจดทะเบียนบริษัท</li><li>ข้อมูลผู้บริหารและโครงสร้างองค์กร</li><li>ประกาศอย่างเป็นทางการ</li><li>สัญญา ข้อตกลง และหลักฐานความสัมพันธ์ทางธุรกิจที่สามารถตรวจสอบได้</li></ul></div>
<div class="principle">{{ icon("search", 32) }}<p class="principle-num">5</p><h3>การตรวจสอบเปรียบเทียบจากหลายแหล่ง (Independent Cross-Verification)</h3><p>ข้อมูลจากแหล่งต่าง ๆ จะต้องนำมาเปรียบเทียบและตรวจสอบร่วมกัน เพื่อพิจารณาว่าความสัมพันธ์ที่มีการกล่าวถึงระหว่าง DSP Pool, DealShaker, Digital OES และ ONE Ecosystem มีหลักฐานที่สามารถตรวจสอบยืนยันได้จริงหรือไม่</p></div>
</div>
<p class="callout">การนำเสนอผลการศึกษาจะต้องแยกข้อเท็จจริง ข้อกล่าวอ้าง ข้อมูลที่อยู่ระหว่างการตรวจสอบ และข้อวิเคราะห์ออกจากกันอย่างชัดเจน โดยไม่สรุปความสัมพันธ์ทางเทคนิค การเงิน หรือองค์กรก่อนที่จะมีหลักฐานเพียงพอ</p>
</div>
</section>

<section class="closing">
{% include "art/orbits.njk" %}
<div class="closing-inner">
<p class="story-num">12.7 · วัตถุประสงค์ของการศึกษา (Research Objective)</p>
<p>วัตถุประสงค์ของการศึกษาส่วนนี้คือการทำความเข้าใจ DSP Pool และ DealShaker ให้ชัดเจนยิ่งขึ้น ทั้งในด้านโครงสร้างทางเทคนิค รูปแบบการดำเนินงาน กลไกการชำระเงิน ความสัมพันธ์ระหว่างองค์กร และบทบาทที่อาจมีภายใน ONE Ecosystem</p>
<p>Digital One OES จะไม่ตั้งสมมติฐานล่วงหน้าว่าธุรกรรมของ DealShaker ถูกส่งเข้าสู่ DSP Pool โดยอัตโนมัติ DSP Pool อยู่ภายใต้การควบคุมของบริษัทใดบริษัทหนึ่ง หรือสินทรัพย์ดิจิทัลที่เกี่ยวข้องทั้งหมดทำงานภายใต้กลไกทางการเงินเดียวกัน</p>
<p>ข้อสรุปทุกประการจะต้องตั้งอยู่บนหลักฐานที่เพียงพอ สามารถตรวจสอบย้อนกลับได้ และได้รับการยืนยันจากแหล่งข้อมูลที่เป็นอิสระ</p>
<p class="closing-final">หลักการสำคัญของการศึกษา คือ การเปิดกว้างต่อการค้นคว้า ตรวจสอบหลักฐานอย่างรอบคอบ แยกข้อกล่าวอ้างออกจากข้อเท็จจริง และยอมรับผลการศึกษาตามหลักฐานที่ปรากฏ ไม่ว่าผลลัพธ์จะออกมาในทิศทางใดก็ตาม</p>
</div>
</section>
