import Header from "./Header";
import Breadcrumb from "./Breadcrumb";
import { useGo } from "../hooks/useGo";

export default function Page({ children, breadcrumb }) {
  const go = useGo();
  return (
    <div className="min-h-screen bg-white text-[#222]">
      <Header />

      {breadcrumb && <Breadcrumb {...breadcrumb} />}

      <main className="mx-auto max-w-6xl px-6 pt-6 pb-12">
        {children}
      </main>
    </div>
  );
}