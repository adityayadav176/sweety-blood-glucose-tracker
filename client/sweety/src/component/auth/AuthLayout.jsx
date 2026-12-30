import BrandPanel from "./BrandPanel";

function AuthLayout({ children }) {
  return (
    <main className="min-h-screen min-w-full">
      <div className="flex min-h-screen">
        <BrandPanel />
        <section className="bg-[#F4F6F6] p-2 md:p-10
          md:w-[55%] w-full flex items-center
          justify-center">
          {children}
        </section>
      </div>
    </main>
  );
}

export default AuthLayout;