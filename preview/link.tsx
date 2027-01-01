export default function Link({ href, ...p }: { href: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>) { return <a href={`#${href}`} {...p} />; }
