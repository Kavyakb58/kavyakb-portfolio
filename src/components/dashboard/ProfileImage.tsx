import Image from "next/image";

export default function ProfileImage() {
  return (
    <div className="relative">
<div className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-300 via-blue-300 to-purple-300 blur-3xl opacity-40" />
      <div className="relative h-80 w-80 overflow-hidden rounded-full border-4 border-white shadow-2xl">
        <Image
          src="/profile.jpg"
          alt="Kavya K B"
          width={320}
          height={320}
          priority
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}

