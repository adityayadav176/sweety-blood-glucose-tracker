import BrandPanel from "./BrandPanel";

function AuthLayout({ children }) {
  return (
    <main className="min-h-dvh lg:h-dvh lg:overflow-hidden">
      <div className="flex min-h-dvh lg:h-full">

        <BrandPanel />

        <section
          className="w-full md:w-[55%] bg-[#F4F6F6]
          flex items-center justify-center
          p-3 sm:p-5 md:p-8 lg:p-10
          lg:overflow-hidden"
        >
          {children}
        </section>

      </div>
    </main>
  );
}

export default AuthLayout;