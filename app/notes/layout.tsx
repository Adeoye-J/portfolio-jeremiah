import DemoNotice from "@/components/DemoNotice";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="w-full max-w-6xl mx-auto px-page-margin pt-gutter-lg"><DemoNotice /></div>
      {children}
    </>
  );
}
