import Link from "next/link";
import Image from "next/image";
import type { Recipe } from "@/app/types/recipe";

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <Link
      href={`/recette/${recipe.slug}`}
      className="block w-full max-w-[380px] justify-self-center rounded-[21px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-dark/40"
      aria-label={`Voir la recette ${recipe.name}`}
    >
      <article
        className="min-h-[731px] overflow-hidden rounded-[21px] bg-white shadow-[0_4px_34px_30px_rgba(0,0,0,0.04)] transition-transform duration-150 hover:-translate-y-0.5"
        style={{ fontFamily: "var(--font-manrope)" }}
      >
        <div className="relative h-[253px] w-full bg-gray-100">
          <Image
            src={`/images/${recipe.image}`}
            alt={recipe.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <span
            className="absolute top-[21px] right-[20px] inline-flex h-[26px] items-center justify-center rounded-[14px] bg-yellow text-[12px] font-normal leading-4 text-[#1b1b1b]"
            style={{ padding: "5px 15px", whiteSpace: "nowrap" }}
          >
            {recipe.time}min
          </span>
        </div>

        <div className="pt-[32px] pb-[25px]" style={{ paddingLeft: "25px", paddingRight: "25px" }}>
          <h3
            className="mb-[29px] text-[18px] font-normal pb-5 leading-[27px] text-[#000000]"
            style={{ fontFamily: "var(--font-anton)" }}
          >
            {recipe.name}
          </h3>

          <div className="flex max-w-[330px] flex-col gap-8">
            <div className="w-full">
              <p className="mb-[15px] text-[12px] pb-2 font-bold uppercase leading-4 tracking-[1.08px] text-[#7a7a7a]">
                RECETTE
              </p>
              <p className="line-clamp-4 text-[14px] leading-[19px] text-[#1b1b1b]">
                {recipe.description}
              </p>
            </div>

            <div className="w-full">
              <p className="mb-[15px] text-[12px] font-bold uppercase leading-4 tracking-[1.08px] text-[#7a7a7a]">
                INGRÉDIENTS
              </p>
              <div className="grid grid-cols-2 gap-x-7 gap-y-5">
                {recipe.ingredients.slice(0, 6).map((ing, idx) => (
                  <div key={idx} className="min-h-[39px] space-y-0.5">
                    <p className="break-words text-[14px] font-medium leading-[19px] text-[#1b1b1b]">{ing.ingredient}</p>
                    <p className="break-words text-[14px] font-normal leading-[19px] text-[#7a7a7a]">
                      {ing.quantity !== undefined && ing.quantity}
                      {ing.unit ? ` ${ing.unit}` : ""}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
