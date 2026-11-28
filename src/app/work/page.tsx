import WorkArtifacts from "@/components/work/WorkArtifacts";
import Footer from "@/components/Footer";

export default function WorkPage() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col items-center px-4 sm:px-8 pt-10">
      <WorkArtifacts />
      <Footer />
    </main>
  );
}
