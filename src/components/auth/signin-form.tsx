"use client"
import { useRouter } from "next/navigation";
import { useState } from "react";

/*É usado esse eleento porque dentro desse componente vai ter interação do usuário*/

export const SigninForm = () =>{
    const router = useRouter();/*Para mudar o usuário de rota */
    const [emailFild, setEmailFild] = useState('');
    const [passwordFild, setPasswordFild] = useState('');

    const handlerEnterClick = () => {
        router.replace('/home');
    }

    return (
        <>
            <input
                placeholder="Digitie seu email"
                value={emailFild}
                onChange={e => setEmailFild(e.target.value)}
            />
            <input
                type="password"
                placeholder="Digitie sua senha"
                value={passwordFild}
                onChange={e => setPasswordFild(e.target.value)}
            />

            <button onClick={handlerEnterClick}>Entrar</button>
        </>
    );
}