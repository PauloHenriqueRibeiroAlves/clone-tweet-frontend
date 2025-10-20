"use client"
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Input } from "../ui/input";
import { faHeart } from "@fortawesome/free-solid-svg-icons";
import { Button } from "../ui/button";

/*É usado esse eleento porque dentro desse componente vai ter interação do usuário*/

export const SigninForm = () =>{
    const router = useRouter();/*Para mudar o usuário de rota */
    const [emailFild, setEmailFild] = useState('');
    const [passwordFild, setPasswordFild] = useState('');

    const handlerEnterButton = () => {
        router.replace('/home');
    }

    return (
        <>
            <Input
                placeholder="Digitie seu email"
                value={emailFild}
                onChange={t => setEmailFild(t)}
            />         

            <Input
                placeholder="Digitie sua senha"
                value={passwordFild}
                onChange={t => setPasswordFild(t)}
                password
            />

            <Button
                label="Entrar"
                onClick={handlerEnterButton}
                size= {1}
            />
        </>
    );
}