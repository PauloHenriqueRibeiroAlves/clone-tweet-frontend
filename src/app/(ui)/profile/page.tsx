import { user } from "@/data/user";
import { redirect } from "next/navigation";

/*Essa página não existe, quando alguém acessar essa página em /profile,
 vai ser mandada para a propria página do perfil que está logado */
export default function Page () {
    redirect('/' + user.slug);

    return null;
}