import { config } from "dotenv";
import OpenAI from "openai";

config();

const openai = new OpenAI({
  apiKey: process.env["OPENAI_API_KEY"] ?? ""
});

export type Category = "food" | "transport" | "utilities" | "shopping" | "other";

const fallbackCategories: { [key: string]: Category } = {
  "กาแฟ": "food",
  "น้ำมัน": "transport",
  "ค่าไฟ": "utilities",
  "รองเท้า": "shopping",
  "ของขวัญ": "shopping",
};

export async function categorize(description: string): Promise<Category> {
  if (!description || description.trim() === "") return "other";

  // ลอง fallback ก่อน ถ้า match keyword
  for (const key in fallbackCategories) {
    if (description.includes(key)) return fallbackCategories[key];
  }

  // ถ้าไม่ match keyword, เรียก OpenAI API
  try {
    const prompt = `
คุณเป็นผู้ช่วยจัดหมวดหมู่รายการค่าใช้จ่าย
จัดหมวดหมู่หนึ่งใน: food, transport, utilities, shopping, other
รายการ: "${description}"
ตอบกลับด้วยคำเดียว
`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0
    });

    const rawCategory = response.choices?.[0]?.message?.content ?? "";
    const category = rawCategory.trim().toLowerCase();

    if (["food", "transport", "utilities", "shopping", "other"].includes(category)) {
      return category as Category;
    }

    return "other";
  } catch (error) {
    console.error("เกิดข้อผิดพลาด:", error);
    return "other"; // fallback ถ้า API fail
  }
}
