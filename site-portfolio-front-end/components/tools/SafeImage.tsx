"use client";

import Image, { ImageProps } from "next/image";

export default function SafeImage(props: ImageProps) {
  const { src, alt, ...rest } = props;

  // Valida strings, undefined, null, URL não permitida, etc.
  const isValid =
    typeof src === "string" &&
    src.trim() !== "" &&
    (src.startsWith("http") || src.startsWith("/"));

  const safeSrc = isValid ? src : "/fallback.png"; // coloque uma imagem válida no /public

  return <Image src={safeSrc} alt={alt} {...rest} />;
}
