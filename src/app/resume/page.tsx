import ResumeSheet from "@/components/resume/ResumeSheet";
import Footer from "@/components/Footer";

export default function ResumePage() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col items-center px-4 sm:px-8 pt-20 sm:pt-28">
      <ResumeSheet />
      <Footer />
    </main>
  );
}
