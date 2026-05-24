import { useAuthActions } from "@convex-dev/auth/react";

export default function SignIn() {
	const { signIn } = useAuthActions();

	const handleSignIn = async () => {
		await signIn("google", { redirectTo: "/profile" });
	};

  return (
    <div>
			<button className="rounded border-black border-2" onClick={handleSignIn}>Sign in with Google</button>
		</div>
  );
}