import { categorize } from "./categorizer";

async function main() {
  const examples = [
    "กาแฟ Cafe Amazon",
    "เติมน้ำมัน ปตท",
    "ค่าไฟฟ้า",
    "รองเท้า Nike",
    "ของขวัญวันเกิด"
  ];

  for (const ex of examples) {
    const cat = await categorize(ex);
    console.log(`"${ex}" -> ${cat}`);
  }
}

main();
