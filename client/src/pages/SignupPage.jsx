import { SignUp } from "@clerk/react";

const SignUpPage = () => {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center py-10">
      <h1 className="mb-6 text-2xl font-bold">Create Your Account</h1>
      <SignUp routing="path" path="/sign-up" signInUrl="/sign-in" />
    </div>
  );
};

export default SignUpPage;