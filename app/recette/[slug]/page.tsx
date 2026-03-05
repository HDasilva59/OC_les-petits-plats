import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import recipesData from "@/recipies.json";
import type { Recipe } from "@/app/types/recipe";

const recipes = recipesData as Recipe[];

function toSentenceParts(description: string) {
  return description
    .split(/[.!?]+/)
    .map((part) => part.trim())
    .filter(Boolean);
}

function formatIngredientValue(quantity?: number | string, unit?: string) {
  if (quantity === undefined && !unit) {
    return null;
  }

  return `${quantity ?? ""}${unit ? ` ${unit}` : ""}`.trim();
}

export default async function RecipePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const recipe = recipes.find((item) => item.slug === slug);

  if (!recipe) {
    notFound();
  }

  const recipeSteps = toSentenceParts(recipe.description);

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-[#ededed] text-[#1b1b1b]">
      <header className="relative h-[96px] w-full overflow-hidden sm:h-[112px] md:h-[124px]">
        <Image src="/hero.jpg" alt="Les Petits Plats" fill className="object-cover brightness-[0.45]" priority />
        <div className="absolute inset-0 mx-auto flex w-full max-w-[1280px] items-center px-5 md:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[28px] uppercase leading-none text-white md:text-[32px]"
            style={{ fontFamily: "var(--font-anton)" }}
          >
            <span>Les Petits Plats</span>
            <span aria-hidden="true" className="mt-[2px] h-[11px] w-[11px] rounded-full border-[2px] border-white" />
          </Link>
        </div>
      </header>

      <main className="mx-auto grid w-full max-w-[1240px] flex-1 grid-cols-1 gap-9 px-5 py-12 md:px-8 md:py-14 lg:grid-cols-[minmax(0,560px)_minmax(0,520px)] lg:justify-center lg:gap-16 lg:py-16">
        <div className="relative mx-auto h-[380px] w-full max-w-[560px] overflow-hidden rounded-[20px] bg-[#cad8dc] sm:h-[500px] lg:mx-0 lg:h-[620px]">
          <Image src={`/images/${recipe.image}`} alt={recipe.name} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 560px" />
        </div>

        <article className="w-full max-w-[520px] lg:pt-1">
          <h1 className="mb-9 text-[40px] leading-[1.05] md:text-[48px]" style={{ fontFamily: "var(--font-anton)" }}>
            {recipe.name}
          </h1>

          <section className="mb-11">
            <h2 className="mb-3 text-[14px] font-semibold uppercase tracking-[0.17em] text-[#7a7a7a]">Temps de préparation</h2>
            <span className="inline-flex rounded-full bg-yellow px-4 py-[7px] text-[15px] font-semibold leading-none text-[#1b1b1b] md:text-[16px]">
              {recipe.time}min
            </span>
          </section>

          <section className="mb-11">
            <h2 className="mb-4 text-[14px] font-semibold uppercase tracking-[0.17em] text-[#7a7a7a]">Ingrédients</h2>
            <div className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3">
              {recipe.ingredients.map((ingredient, index) => {
                const ingredientValue = formatIngredientValue(ingredient.quantity, ingredient.unit);

                return (
                  <div key={`${ingredient.ingredient}-${index}`}>
                    <p className="text-[19px] font-medium leading-tight">{ingredient.ingredient}</p>
                    {ingredientValue && (
                      <p className="mt-[2px] text-[16px] leading-tight text-[#7a7a7a]">
                        {ingredientValue}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          <section className="mb-11">
            <h2 className="mb-3 text-[14px] font-semibold uppercase tracking-[0.17em] text-[#7a7a7a]">Ustensiles nécessaires</h2>
            <div className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3">
              {recipe.ustensils.map((ustensil, index) => (
                <div key={`${ustensil}-${index}`}>
                  <p className="text-[19px] font-medium leading-tight">{ustensil}</p>
                  <p className="mt-[2px] text-[16px] leading-tight text-[#7a7a7a]">1</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-11">
            <h2 className="mb-3 text-[14px] font-semibold uppercase tracking-[0.17em] text-[#7a7a7a]">Appareils nécessaires</h2>
            <div>
              <p className="text-[19px] font-medium leading-tight">{recipe.appliance}</p>
              <p className="mt-[2px] text-[16px] leading-tight text-[#7a7a7a]">1</p>
            </div>
          </section>

          <section>
            <h2 className="mb-4 text-[14px] font-semibold uppercase tracking-[0.17em] text-[#7a7a7a]">Recette</h2>
            <ol className="list-decimal space-y-2 pl-5 text-[15px] leading-[1.6] md:text-[16px]">
              {recipeSteps.map((step, index) => (
                <li key={`${step.slice(0, 32)}-${index}`}>{step}</li>
              ))}
            </ol>
          </section>
        </article>
      </main>

      <footer className="bg-black py-12 text-center text-sm text-white">
        Copyright © {new Date().getFullYear()} - Les Petits Plats
      </footer>
    </div>
  );
}
