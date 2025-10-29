"use client"

import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { Input } from "./input";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";

type Props = {
    defaulValue?: string;
    hideOnSearch?: boolean; /*Precisa dessa fução na rederização porque toda a página vai sumir e vai fazer a áre de pesquisa sumir depois que renderizar*/
}

export const SearchInput = ({ defaulValue, hideOnSearch }: Props) => {
    const router = useRouter();
    const pathname = usePathname();/*Função para saber qual página o usuário está */
    const [searchInput, setSearchInput] = useState(defaulValue ?? '');

    const hundleSearchEnter = () => {
        if(searchInput) {
            router.push('/search?q='+encodeURIComponent(searchInput));
        }
    }

    if(hideOnSearch && pathname === '/search') return null;

    return (
        <Input
            placeholder="Buscar"
            icon={faMagnifyingGlass}
            filled
            value={searchInput}
            onChange={t => setSearchInput(t)}
            onEnter={hundleSearchEnter}
        />
    );
}