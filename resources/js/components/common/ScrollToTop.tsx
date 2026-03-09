import { useEffect } from "react";
import { usePage } from "@inertiajs/react";

export function ScrollToTop() {
  // Mengambil current URL dari Inertia
  const { url } = usePage();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  // Trigger useEffect setiap kali URL berubah
  }, [url]);

  return null;
}