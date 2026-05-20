import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import Course from "../components/course";

export default function Catalog() {
const tasks = useQuery(api.courses.get);
	return (
		<div className="grid place-items-center gap-4 grid-cols-5 m-4">
			{tasks?.map(({ _id, name, creator }) => <Course key={_id} name={name} creator={creator} />)}
		</div>
	);
}