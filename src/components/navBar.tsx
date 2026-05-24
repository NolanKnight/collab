import NavButton from "./navButton";
import { useConvexAuth } from "@convex-dev/auth/react";
import { api } from "../../convex/_generated/api";
import { useQuery } from "convex/react";

export default function NavBar() {
	const { isAuthenticated } = useConvexAuth();
	const user = useQuery(api.users.current);

	console.log("user", user);

	return (
		<div className="w-full h-[17vh] grid grid-cols-6 place-items-center text-white bg-green-700">
			<NavButton text="Collab" link="/" className="font-bold leading-10 text-4xl col-span-2" />
			<div className="w-full grid grid-cols-4 col-span-3 col-start-4 place-items-center text-lg">
				<NavButton text="Catalog" link="/catalog" />
				<NavButton text="Solutions" link="/solutions" />
				<NavButton text="About" link="/about" />
				{isAuthenticated ? <NavButton text="Profile" link="/profile" /> :
				<NavButton text="Sign In" link="/sign-in" />}
			</div>
		</div>
	);
}