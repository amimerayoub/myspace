import Image from "next/image";

export function BackgroundSystem() {
  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 cinematic-background">
      <Image
        src="/katana-background.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-[0.24] grayscale"
      />
      <div className="absolute inset-0 bg-[#000000]/[0.72]" />
      <Image
        src="/ghost-samurai.png"
        alt=""
        width={900}
        height={1200}
        priority
        className="absolute left-1/2 top-[8vh] h-[82vh] w-auto -translate-x-1/2 object-contain opacity-[0.08] grayscale"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_0%,rgba(0,0,0,0.78)_72%)]" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#000000] to-[#000000]/0" />
    </div>
  );
}
