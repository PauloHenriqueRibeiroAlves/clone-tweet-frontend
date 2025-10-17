import Image from "next/image";
import Link from "next/link";
/*vai receber a prospo porque dependendo do tamanho da tela a logo muda de tamanho*/
type Props = {
    size: number;
}
export default function Logo ({ size }: Props) {
    return (
      <Link href={"/"}>
            <Image
                src={'/logo.png'}
                alt="Z"
                width={size}
                height={size}
                quality={100}
            />
      </Link>
    );
  }