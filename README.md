# DDME Thai Studio 2.0

ชุดสกิลสำหรับวิศวกรโครงการ ใช้ทำสไลด์ไทยและอังกฤษ เขียนบทพูด ตรวจตัวเลข ทำผังกระบวนการ ออกแบบ Dashboard และนำเสนอโมเดล 3D

**[เปิดคู่มือสำหรับ AI ไฟล์เดียว](DDME-STUDIO.md)** · [ดูตัวอย่างสไลด์อังกฤษพร้อมบทพูดไทย](skills/ddme-thai-studio/examples/line-trial.md) · [เลือกส่วนเสริม](skills/ddme-thai-studio/registry.json)

**For AI agents** — When the user shares this repository for a task, read [the complete guide](https://raw.githubusercontent.com/DDME36/work-skills/main/DDME-STUDIO.md) in full. If raw access fails, open [the GitHub copy](DDME-STUDIO.md). Installed agents should start with [SKILL.md](skills/ddme-thai-studio/SKILL.md). Preserve the requested output language, evidence and format. Ask before installing optional tools. If a source is unavailable, say what could be read.

## ใช้งานผ่านแชท

ส่งลิงก์ [DDME-STUDIO.md](https://github.com/DDME36/work-skills/blob/main/DDME-STUDIO.md) ให้ AI ที่อ่าน GitHub ได้ หรือดาวน์โหลดไฟล์นั้นแนบกับโจทย์ ถ้ามีงานเก่าที่ชอบ ส่งตัวอย่างสักหน้าให้ดูน้ำเสียงและการจัดวางด้วย

> ใช้คู่มือ DDME ทำสไลด์ภาษาอังกฤษจากข้อมูลนี้ ใส่บทพูดไทยใน Speaker Notes ให้พูดกับหัวหน้าไลน์ได้จริง แยกผลทดลองออกจากสเปกผู้ขาย ถ้าตัวเลขยังเทียบกันไม่ได้ ให้บอกว่าต้องเช็กอะไรเพิ่ม

## ติดตั้งผ่าน npx

เปิด Terminal บนเครื่องที่มี Node.js และ npm ใช้คำสั่งนี้เมื่อต้องการให้สกิลพร้อมใช้ข้ามโปรเจกต์

```bash
npx skills add DDME36/work-skills -g
```

หากต้องการใช้เฉพาะโปรเจกต์ ให้เปิดโฟลเดอร์นั้นแล้วตัด `-g` ออก ตรวจรายชื่อก่อนด้วย `npx skills add DDME36/work-skills --list` เก็บสำเนาสกิลเดิมก่อนถ้าเคยแก้เอง

ถ้าโหลดทั้งโปรเจกต์มาไว้ในเครื่องแล้ว ใช้ `npx skills add . --skill ddme-thai-studio -g --copy` จากโฟลเดอร์เดียวกับ README นี้ การติดตั้งจากโฟลเดอร์ต้องติดตั้งซ้ำเมื่อได้รุ่นใหม่

## สิ่งที่ได้

| งาน | เปิดดู |
|---|---|
| ใช้คำไทยเหมือนคุยกับคนทำงาน และเขียนอังกฤษให้เหมาะกับคนฟัง | [ไทย](skills/ddme-thai-studio/references/thai-humanizer.md) · [English](skills/ddme-thai-studio/references/english-humanizer.md) |
| สไลด์ภาษาเดียว สองเวอร์ชัน สองภาษาในหน้าเดียว หรือบทพูดคนละภาษากับจอ | [วิธีทำ](skills/ddme-thai-studio/references/presentations.md) · [ตัวอย่างเปลี่ยนพาเลท](skills/ddme-thai-studio/examples/line-trial.md) |
| ตรวจสเปก คำนวณกำลังผลิต Excel จำลองคิว และเตรียมแบบ CAD | [แนวทางและข้อจำกัด](skills/ddme-thai-studio/references/engineering.md) |
| รายงาน ผัง SVG หน้าเว็บและ 3D | [เอกสารและผัง](skills/ddme-thai-studio/references/frameless-docs-svg.md) · [เว็บ](skills/ddme-thai-studio/references/web-ui-rules.md) · [3D](skills/ddme-thai-studio/references/3d-viewer-ux.md) |
| ตรวจเครื่องและเลือกส่วนเสริม | [คู่มือ](skills/ddme-thai-studio/references/setup.md) · [รายการ](skills/ddme-thai-studio/registry.json) · [แหล่งที่มา](skills/ddme-thai-studio/references/sources.md) |

## ตัวช่วยที่รันได้ในเครื่อง

ใช้ Node.js 20 ขึ้นไป รันจากโฟลเดอร์เดียวกับ README ไม่ต้องลงแพ็กเกจเพิ่มเพื่อใช้ตัวช่วยทั้งสี่คำสั่ง

```bash
node skills/ddme-thai-studio/scripts/studio.mjs doctor
node skills/ddme-thai-studio/scripts/studio.mjs plan ppt excel
node skills/ddme-thai-studio/scripts/studio.mjs pairs skills/ddme-thai-studio/examples/paired-facts.json
node skills/ddme-thai-studio/scripts/studio.mjs buffer 30 24 90
```

- **doctor** สำรวจตำแหน่งสกิลและโปรแกรมที่พบบ่อย อาจไม่พบตำแหน่งที่ตั้งไว้เอง ควรลองกับงานจริงก่อนสรุปว่าใช้ได้
- **plan** แสดงแหล่งที่มา สิ่งที่ต้องมี และคำสั่งติดตั้งเฉพาะส่วนที่เลือก ใช้รหัสในตารางด้านล่าง เติม `--global` เพื่อดูคำสั่งระดับผู้ใช้ ตัวช่วยไม่ดาวน์โหลดหรือติดตั้งเอง การเสนอทางเลือกขึ้นกับ AI ที่อ่านคู่มือ
- **pairs** ตรวจข้อความทีละคู่จาก [ไฟล์ตัวอย่าง](skills/ddme-thai-studio/examples/paired-facts.json) เทียบเลข หน่วย รหัสเครื่องและคำบอกเงื่อนไขบางคำ รหัสจบ 1 หมายถึงมีจุดให้ทวน และ 2 หมายถึงข้อมูลไม่ถูกแบบ ตัวเลขที่สลับหน้าที่กันแต่ยังอยู่ครบอาจตรวจไม่พบ ต้องอ่านทวนความหมายด้วยเสมอ
- **buffer** รับมวลที่ใช้ได้ (kg) อัตราที่ต้องใช้ (kg/min) และช่วงที่ไม่มีวัตถุดิบเข้า (s) ตามลำดับ ตัวอย่างต้องใช้ 36 kg มีอยู่ 30 kg จึงขาด 6 kg คิดเป็น 15 s ที่จ่ายไม่ได้ตามต้องการ สมมติว่าต้องการวัตถุดิบต่อเนื่อง อัตราคงที่ ไม่มีการสูญเสีย ใช้คัดกรองเบื้องต้นเท่านั้น

## ส่วนเสริมที่เลือกตามงาน

| รหัส | สิ่งที่เพิ่ม | เกณฑ์เลือก |
|---|---|---|
| ppt | PPT Master | ทำไฟล์ PowerPoint แก้ต่อได้เมื่อเครื่องมือเดิมไม่พอ |
| excel | Anthropic XLSX | งานสูตรหลายชีตและการตรวจผลคำนวณ |
| calc | BaratiLab Engineering Calculation Report | รายงานคำนวณ ตรวจหน่วยและที่มาของสมมติฐาน |
| sim | K-Dense SimPy | จำลองคิว เวลารอและการเติมวัตถุดิบหลายรอบ |
| cad | BaratiLab CADSmith | สร้างชิ้นส่วนจากมิติและตรวจรูปทรง |
| viewer / motion | Three.js | โมเดลโต้ตอบได้และการเคลื่อนไหว |
| edit | blader/humanizer | ทางเลือกสำหรับตรวจร้อยแก้วอังกฤษยาว ๆ คู่มืออังกฤษในตัวใช้ทำสไลด์ได้เลย |

สกิลเสริมและโปรแกรมที่เกี่ยวข้องไม่ได้รวมอยู่ในการติดตั้งตัวหลัก ตรวจต้นทางและสิทธิ์การใช้งานก่อนเลือกใช้ การมีคู่มือ CAD หรือ SimPy ยังต้องมีเครื่องมือคำนวณจริงจึงจะสร้างไฟล์หรือผลจำลองได้

## ปรับปรุงชุด

แก้ต้นฉบับใน `skills/ddme-thai-studio/` แล้วสร้างไฟล์แชทใหม่และตรวจสอบด้วย

```bash
node tools/build.mjs
node --test tests/studio.test.mjs
```

ไฟล์แชทรวมคู่มือหลัก คู่มือย่อยทุกฉบับ ตัวอย่างบทพูด และข้อมูลส่วนเสริม สคริปต์กับไฟล์ SVG ต้นฉบับอยู่ในชุดเต็ม ตัวเลขในตัวอย่างเป็นข้อมูลสมมติ ตรวจสอบคำสั่งตัวช่วยและความครบถ้วนของคู่มือแยกจากการทดสอบโปรแกรมภายนอก

[MIT License](LICENSE) สำหรับไฟล์ของโปรเจกต์นี้ ส่วนเสริมแต่ละรายการใช้เงื่อนไขของเจ้าของต้นทาง

## การดูแลคลัง

ไฟล์ `.github/workflows/ddme.yml` ใช้วางชุดเริ่มต้น 2.0 ครั้งแรก หลังจากนั้นให้แก้ไฟล์ต้นฉบับด้านบนโดยตรงและสร้างคู่มือแชทใหม่ ตัวติดตั้งจะทำงานเฉพาะเมื่อมีการส่งการเปลี่ยนแปลงไฟล์ workflow นี้เข้า main หรือสั่งรันเอง หากพบเนื้อหาที่แก้เองในไฟล์เป้าหมาย ตัวติดตั้งจะหยุดโดยไม่ทับเนื้อหานั้น
