import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useAuthActions } from "@convex-dev/auth/react";

export default function Catalog() {
	const user = useQuery(api.users.current);
	const { signOut } = useAuthActions();

	return (
		<div className="grid place-items-center gap-4 grid-cols-5 m-4">
			{user ? 
				<div>
					<h1>{user.name}</h1>
					<button onClick={signOut}>Sign Out</button>
				</div>
			:
				<h1>Not signed in</h1>
			}
		</div>
	);
}