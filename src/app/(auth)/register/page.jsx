
import RegisterForm from "../_components/RegisterForm";

export const metadata = {
  title: "Create Account",
  description: "Join the community and start driving social change",
};

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10 dark:bg-[#131312]">
      <RegisterForm />
    </main>
  );
}
