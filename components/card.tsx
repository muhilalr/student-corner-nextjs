import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface CardProps {
  image: string;
  title: string;
  description: string;
  href?: string;
}

const Card = ({ image, title, description, href = "#" }: CardProps) => {
  const batasKarakter = 100;
  const visibleDescription =
    description.length > batasKarakter
      ? `${description.substring(0, batasKarakter)}...`
      : description;

  return (
    <article className="flex h-full flex-col rounded-2xl bg-white/6 border border-white/12 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 p-6">
      <div className="relative aspect-3/2 w-full">
        <img
          src={image}
          alt={title}
          fill
          className="rounded-xl object-cover brightness-85"
        />
      </div>

      <h3 className="mt-4 mb-2 text-white leading-snug text-lg font-semibold">
        {title}
      </h3>

      <p className="mb-4 text-sm text-white/50 leading-relaxed text-justify">
        {visibleDescription}
      </p>

      <Link href={href} className="mt-auto">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400/90">
          Pelajari Selengkapnya
          <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </Link>
    </article>
  );
};

export default Card;
