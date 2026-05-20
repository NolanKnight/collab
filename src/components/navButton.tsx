export default function NavButton({ text, link, className }: { text: string, link:string, className?: string }) {
	return (
		<a href={link} className={`rounded-none ${className!}`}>
			{text}
		</a>
	);
}