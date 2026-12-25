
import LogInForm from "../_components/LogInForm";

export const metadata = {
  title: "Login",
  description: "Login to Hermione",
};

export default function LogInPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10 dark:bg-[#131312]">
      <LogInForm />
    </main>
  );
}
