import { NotFoundContent } from "@/components/NotFoundContent";
import { V2Footer as Footer } from "@/components/v2/Footer";
import { V2Header as Header } from "@/components/v2/Header";

/** Global 404 for URLs outside the (site) group — provides its own header and footer. */
export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="flex-1">
        <NotFoundContent />
      </main>
      <Footer />
    </>
  );
}
