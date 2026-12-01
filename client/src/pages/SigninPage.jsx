import { SignIn } from "@clerk/react";

const SignInPage = () => {
  return (
    <div className="flex justify-center py-6">
      <SignIn
        routing="path"
        path="/sign-in"
        signUpUrl="/sign-up"
        fallbackRedirectUrl="/"
      />
    </div>
  );
};

export default SignInPage;