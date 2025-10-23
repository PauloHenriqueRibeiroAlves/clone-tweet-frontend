"use client"
import { IconDefinition } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = {
    label: string;
    icon: IconDefinition;
    href: string;
    active?: boolean;
}
export const NavItem = ({ label, icon, href, active }: Props) => {
    const patName = usePathname();/*Usamos essa função para identificar qual página estamos */
    const isMe = patName === href;
    return(
        <Link href={href} className={`flex items-center gap-6 py3 ${active || isMe ? 'opacity-100' : 'opacity-50'} hover:opacity-100`}>
            <FontAwesomeIcon icon={icon} className="size-6" />
            <div className="text-lg">{label}</div>
        </Link>
    );
}