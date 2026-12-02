import { V2Footer as Footer } from "@/components/v2/Footer";
import { V2Header as Header } from "@/components/v2/Header";

/** Site shell: header, main content and footer. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
    </>
  );
}
