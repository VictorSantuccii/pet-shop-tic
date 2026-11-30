import { Outlet } from "react-router-dom";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";

export function Layout() {
  return (
    <div>
      <SiteHeader />
      <div className="overflow-x-hidden pt-20">
        <Outlet />
      </div>
      <SiteFooter />
    </div>
  );
}
