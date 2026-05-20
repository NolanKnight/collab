export default function Course({ name, creator }: { name: string, creator: string }) {
	return (
		<div className="border-2 w-full border-gray-300 rounded-md p-4">
			<h2 className="text-lg font-semibold">{name}</h2>
			<p className="text-gray-600">Created by {creator}</p>
		</div>
	);
}