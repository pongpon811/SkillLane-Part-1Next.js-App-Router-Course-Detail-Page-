# คำตอบ

## 1. ทำไมเลือก `revalidate = 3600`

ข้อมูล course detail (ชื่อ, ราคา, คำอธิบาย) ไม่ได้เปลี่ยนบ่อย ไม่จำเป็นต้อง render ใหม่ทุก request เหมือน `getServerSideProps` เดิมที่จะทำให้ server รับภาระหนักตอน traffic สูง

เลยใช้ ISR ตั้ง `revalidate` ไว้ที่ 3600 วินาที (1 ชั่วโมง) ให้ Next.js serve หน้าจาก cache ทันทีเกือบทุก request แล้วค่อย regenerate ใหม่เบื้องหลังทุก 1 ชม. โดยไม่ต้อง block user ที่เข้ามา ได้ทั้งความเร็วและข้อมูลไม่เก่าเกินไป

(โค้ดที่ `app/courses/[id]/page.tsx` บรรทัด 8-12)

## 2. ทำไมตั้ง `dynamicParams = true`

Pre-render ไว้แค่ 10 course ยอดนิยม (id 1-10) ตอน build แต่ในระบบจริงมี course เป็นร้อยเป็นพัน ถ้าตั้ง `dynamicParams = false` course ที่ไม่ได้ pre-render ไว้จะโดน 404 ทันทีทั้งที่มันมีอยู่จริงในระบบ

เลยตั้งเป็น `true` แทน — id ที่ไม่ได้ pre-build ไว้ยัง render ได้ปกติ (ครั้งแรกช้ากว่านิดหน่อยเพราะ render สด) แล้วก็ถูก cache ไว้ด้วย ISR (revalidate ข้างบน) สำหรับ request ถัดไป

(โค้ดที่ `app/courses/[id]/page.tsx` บรรทัด 14-22)
