import Image from "next/image";

export function BrandMark() {
  return (
    <Image
      className="brand-mark"
      src="/elecsoc-logo.png"
      alt=""
      width={48}
      height={48}
      priority
    />
  );
}
