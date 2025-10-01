import SignupForm from "@/components/SignupForm";

export default function SignupPage() {
  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-center mb-8">新規登録</h1>
      <SignupForm />
    </div>
  );
}
