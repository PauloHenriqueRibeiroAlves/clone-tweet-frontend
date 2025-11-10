import { GeneralHeader } from "@/components/ui/general-header";
import { user } from "@/data/user";

/*Tudo que estiver aqui é rota dinâmica */
export default function Page () {
    return(
        <div>
            <GeneralHeader backHref="/">
                <div className="font-bold">{user.name}</div>
                <div className="text-xs text-gray-500">{user.postCount} posts</div>
            </GeneralHeader>
            <section className="border-b-2 border-gray-900">
                <div className="bg-gray-500 h-20 bg-no-repeat bg-cover bg-center"
                    style={{ background: 'url('+user.cover+')'}}/*plano de fundo do usuário*/
                ></div>
            </section>
        </div>
    );
}