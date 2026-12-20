import { Header } from "./Header";
import { Footer, CtaBand } from "./Footer";
export function Shell({ children, cta = true }: { children: React.ReactNode; cta?: boolean }) {
  return (<><Header /><main>{children}</main>{cta && <CtaBand />}<Footer /></>);
}
