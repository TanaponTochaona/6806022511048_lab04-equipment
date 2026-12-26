// ทุกฟังก์ชันที่คุยกับ API อยู่ไฟล์นี้ที่เดียว component ไม่เรียก fetch เอง
// อย่าลืม export หน้าฟังก์ชัน
//
// CP1
//   - getItems(): Promise<Equipment[]>   GET /api/items
//     ตรวจ res.ok ถ้าไม่ใช่ให้ throw new Error(`โหลดไม่สำเร็จ (${res.status})`)
//
// CP3 (ถ้า res.ok เป็น false ให้ throw ข้อความจาก server คือ body.message)
//   - addRequest(name)              POST   /api/items             ส่ง { name }
//   - borrowRequest(id, userId)     POST   /api/items/:id/borrow  ส่ง { userId }
//   - returnRequest(id)             POST   /api/items/:id/return
//   - removeRequest(id)             DELETE /api/items/:id
//   ทำสำเร็จแล้ว server ตอบ 204 ไม่มีเนื้อหา (ยกเว้นเพิ่ม) จึงไม่ต้อง res.json()

import type { Equipment } from "./types";

// CP1
export async function getItems(): Promise<Equipment[]> {
  const res = await fetch("/api/items");

  if (!res.ok) {
    throw new Error(`โหลดไม่สำเร็จ (${res.status})`);
  }

  return res.json();
}

// ตรวจสอบข้อผิดพลาดจาก Server
async function checkResponse(res: Response): Promise<void> {
  if (!res.ok) {
    const body: unknown = await res.json();

    let message = `เกิดข้อผิดพลาด (${res.status})`;

    if (
      typeof body === "object" &&
      body !== null &&
      "message" in body &&
      typeof body.message === "string"
    ) {
      message = body.message;
    }

    throw new Error(message);
  }
}

// เพิ่มอุปกรณ์
export async function addRequest(name: string): Promise<Equipment> {
  const res = await fetch("/api/items", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name }),
  });

  await checkResponse(res);
  return res.json();
}

// ยืมอุปกรณ์
export async function borrowRequest(
  id: number,
  userId: string,
): Promise<void> {
  const res = await fetch(`/api/items/${id}/borrow`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ userId }),
  });

  await checkResponse(res);
}

// คืนอุปกรณ์
export async function returnRequest(id: number): Promise<void> {
  const res = await fetch(`/api/items/${id}/return`, {
    method: "POST",
  });

  await checkResponse(res);
}

// ลบอุปกรณ์
export async function removeRequest(id: number): Promise<void> {
  const res = await fetch(`/api/items/${id}`, {
    method: "DELETE",
  });

  await checkResponse(res);
}
