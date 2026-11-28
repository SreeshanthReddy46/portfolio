import ConnectSheet from "@/components/connect/ConnectSheet";
import Footer from "@/components/Footer";

export default function ConnectPage() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col items-center px-4 sm:px-8 pt-20 sm:pt-28">
      <ConnectSheet />
      <Footer />
    </main>
  );
}
