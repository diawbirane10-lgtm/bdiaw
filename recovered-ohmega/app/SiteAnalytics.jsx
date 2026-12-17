"use client";

import { Analytics } from "@vercel/analytics/next";
import { usePathname } from "next/navigation";
import VisitTracker from "./VisitTracker";
import BasicAudience from "./BasicAudience";
import CookieConsent,{useConsent,currentChoice} from "./CookieConsent";

export default function SiteAnalytics() {
  const pathname = usePathname();
  const choice=useConsent();
  if (pathname?.startsWith("/admin")) return null;
  return <><CookieConsent choice={choice}/><BasicAudience/>{choice==="accepted"&&<><Analytics beforeSend={event=>currentChoice()==="accepted"&&!location.pathname.startsWith("/admin")?event:null}/><VisitTracker /></>}</>;
}
