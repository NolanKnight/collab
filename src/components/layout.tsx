import type { ReactNode } from "react";
import NavBar from "./navBar";

export default function Layout({ children }: { children: ReactNode }) {
	return (
		<div className="w-full h-full min-h-screen bg-green-100">
			<NavBar />
			<div className="w-full h-full row-span-5">
				{children}
			</div>
		</div>
	);
}