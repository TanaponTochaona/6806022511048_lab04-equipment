import { useQuery } from "@tanstack/react-query";
import type { Equipment } from "./types";
import { getItems } from "./api";
import { EquipmentList } from "./components/EquipmentList";
import { listAvailable } from "./domain/borrowRules";

export default function App() {
  const {
    data: items = [],
    isPending,
    isError,
    error,
  } = useQuery<Equipment[], Error>({
    queryKey: ["items"],
    queryFn: getItems,
  });

  if (isPending) {
    return <p>กำลังโหลด...</p>;
  }

  if (isError) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <main>
      <h1>ระบบยืม-คืนอุปกรณ์</h1>

      <p>
        มีอุปกรณ์ {items.length} รายการ · ว่าง {listAvailable(items).length}
      </p>

      <EquipmentList items={items} />
    </main>
  );
}