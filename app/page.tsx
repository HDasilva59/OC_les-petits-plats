"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import recipesData from "@/recipies.json";
import RecipeCard from "@/app/components/RecipeCard";
import type { AdvancedFilterType, Recipe, SelectedTag } from "@/app/types/recipe";

const recipes = recipesData as Recipe[];

const dropdownConfig: { type: AdvancedFilterType; label: string; placeholder: string }[] = [
  { type: "ingredients", label: "Ingrédients", placeholder: "Rechercher un ingrédient" },
  { type: "appliances", label: "Appareils", placeholder: "Rechercher un appareil" },
  { type: "ustensils", label: "Ustensiles", placeholder: "Rechercher un ustensile" },
];

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function recipeMatchesMainQuery(recipe: Recipe, mainQuery: string) {
  if (mainQuery.length < 3) {
    return true;
  }

  const searchableValues = [
    recipe.name,
    recipe.description,
    ...recipe.ingredients.map((ingredient) => ingredient.ingredient),
  ]
    .map(normalize)
    .join(" ");

  return searchableValues.includes(mainQuery);
}

function recipeMatchesTag(recipe: Recipe, tag: SelectedTag) {
  const target = normalize(tag.value);

  if (tag.type === "ingredients") {
    return recipe.ingredients.some((ingredient) => normalize(ingredient.ingredient) === target);
  }

  if (tag.type === "appliances") {
    return normalize(recipe.appliance) === target;
  }

  return recipe.ustensils.some((ustensil) => normalize(ustensil) === target);
}

function uniqueSorted(values: string[]) {
  return [...new Set(values.map((value) => value.trim()).filter(Boolean))].sort((a, b) =>
    a.localeCompare(b, "fr", { sensitivity: "base" })
  );
}

export default function Home() {
  const [mainQueryInput, setMainQueryInput] = useState("");
  const [openDropdown, setOpenDropdown] = useState<AdvancedFilterType | null>(null);
  const [selectedTags, setSelectedTags] = useState<SelectedTag[]>([]);
  const [dropdownSearch, setDropdownSearch] = useState<Record<AdvancedFilterType, string>>({
    ingredients: "",
    appliances: "",
    ustensils: "",
  });

  const normalizedMainQuery = normalize(mainQueryInput);

  const filteredRecipes = useMemo(() => {
    return recipes.filter((recipe) => {
      const matchesMain = recipeMatchesMainQuery(recipe, normalizedMainQuery);
      const matchesSelectedTags = selectedTags.every((tag) => recipeMatchesTag(recipe, tag));

      return matchesMain && matchesSelectedTags;
    });
  }, [normalizedMainQuery, selectedTags]);

  const availableFilterValues = useMemo(() => {
    return {
      ingredients: uniqueSorted(filteredRecipes.flatMap((recipe) => recipe.ingredients.map((item) => item.ingredient))),
      appliances: uniqueSorted(filteredRecipes.map((recipe) => recipe.appliance)),
      ustensils: uniqueSorted(filteredRecipes.flatMap((recipe) => recipe.ustensils)),
    };
  }, [filteredRecipes]);

  const selectedTagKeys = useMemo(
    () =>
      new Set(selectedTags.map((tag) => `${tag.type}:${normalize(tag.value)}`)),
    [selectedTags]
  );

  const addTag = (type: AdvancedFilterType, value: string) => {
    const key = `${type}:${normalize(value)}`;

    if (selectedTagKeys.has(key)) {
      return;
    }

    setSelectedTags((current) => [...current, { type, value }]);
    setDropdownSearch((current) => ({ ...current, [type]: "" }));
    setOpenDropdown(null);
  };

  const removeTag = (tagToRemove: SelectedTag) => {
    setSelectedTags((current) =>
      current.filter(
        (tag) => !(tag.type === tagToRemove.type && normalize(tag.value) === normalize(tagToRemove.value))
      )
    );
  };

  const noResultsMessage =
    filteredRecipes.length === 0 && normalizedMainQuery.length >= 3
      ? `Aucune recette ne contient "${mainQueryInput.trim()}" vous pouvez chercher "tarte aux pommes", "poisson", etc.`
      : null;

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#ededed] text-[#1b1b1b]">
      <header className="relative h-[400px] w-full overflow-hidden md:h-[400px] ">
        <Image
          src="/hero.jpg"
          alt="Les Petits Plats hero"
          fill
          className="object-cover brightness-[0.45]"
          priority
        />

        <div className="absolute inset-0 mx-auto flex w-full flex-col px-4 md:px-8">
          <div className="pt-6 padd md:pt-10">
            <p className="pl-4 text-[28px] uppercase leading-none text-white md:text-3xl " style={{ fontFamily: "var(--font-anton)" }}>
              Les Petits Plats
            </p>
          </div>

          <div className="flex flex-1 flex-col items-center justify-center gap-6 pb-8 md:gap-7 md:pb-12">
            <h1
              className="max-w-[900px] text-center text-[32px] leading-[1.2] text-yellow md:text-[44px]"
              style={{ fontFamily: "var(--font-anton)" }}
            >
              DÉCOUVREZ NOS RECETTES
              <br />
              DU QUOTIDIEN, SIMPLES ET DÉLICIEUSES
            </h1>

            <div className="relative w-full max-w-[700px]">
              <input
                type="text"
                value={mainQueryInput}
                onChange={(event) => setMainQueryInput(event.target.value)}
                placeholder="Rechercher une recette, un ingrédient..."
                className="h-[52px] w-full rounded-[11px] bg-white pl-6 pr-[60px] text-[14px] text-gray-dark outline-none placeholder:text-gray-light"
                style={{ paddingLeft: "1.5rem" }}
              />
              <button
                type="button"
                aria-label="Rechercher"
                className="absolute right-[7px] top-1/2 flex h-[38px] w-[38px] -translate-y-1/2 items-center justify-center rounded-[7px] bg-gray-dark text-white transition-colors hover:bg-yellow hover:text-gray-dark"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full ">
        <div className="mb-6 flex  flex-col gap-5 p-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-wrap gap-5">
            {dropdownConfig.map((config) => {
              const localQuery = normalize(dropdownSearch[config.type]);
              const options = availableFilterValues[config.type].filter((option) => {
                const key = `${config.type}:${normalize(option)}`;
                return !selectedTagKeys.has(key) && normalize(option).includes(localQuery);
              });

              return (
                <FilterDropdown
                  key={config.type}
                  label={config.label}
                  placeholder={config.placeholder}
                  isOpen={openDropdown === config.type}
                  options={options}
                  inputValue={dropdownSearch[config.type]}
                  onToggle={() =>
                    setOpenDropdown((current) => (current === config.type ? null : config.type))
                  }
                  onInputChange={(value) =>
                    setDropdownSearch((current) => ({ ...current, [config.type]: value }))
                  }
                  onSelect={(value) => addTag(config.type, value)}
                />
              );
            })}
          </div>

          <p
            className="text-[21px] font-normal leading-none text-gray-dark lg:ml-auto"
            style={{ fontFamily: "var(--font-anton)" }}
          >
            {filteredRecipes.length} recettes
          </p>
        </div>

        {selectedTags.length > 0 && (
          <div className="mb-8 flex flex-wrap gap-3">
            {selectedTags.map((tag) => (
              <button
                key={`${tag.type}-${tag.value}`}
                type="button"
                onClick={() => removeTag(tag)}
                className="inline-flex items-center gap-2 rounded-lg bg-yellow px-4 py-2 text-sm font-semibold text-gray-dark"
              >
                <span>{tag.value}</span>
                <span aria-hidden="true">×</span>
              </button>
            ))}
          </div>
        )}

        {noResultsMessage ? (
          <p className="mb-16 text-[22px] leading-relaxed text-gray-dark">{noResultsMessage}</p>
        ) : filteredRecipes.length === 0 ? (
          <p className="mb-16 text-[22px] leading-relaxed text-gray-dark">
            Aucune recette ne correspond aux tags choisis.
          </p>
        ) : (
          <div className="mb-16 flex justify-center">
            <div className="grid w-full max-w-[1500px] grid-cols-1 gap-x-[50px] gap-y-[50px] md:grid-cols-2 xl:grid-cols-3">
              {filteredRecipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>
          </div>
        )}
      </main>

      <footer className="bg-black py-10 text-center text-sm text-white min-h-120px]">
        Copyright © {new Date().getFullYear()} - Les Petits Plats
      </footer>
    </div>
  );
}

function FilterDropdown({
  label,
  placeholder,
  isOpen,
  options,
  inputValue,
  onToggle,
  onInputChange,
  onSelect,
}: {
  label: string;
  placeholder: string;
  isOpen: boolean;
  options: string[];
  inputValue: string;
  onToggle: () => void;
  onInputChange: (value: string) => void;
  onSelect: (value: string) => void;
}) {
  return (
    <div className="relative min-w-[180px] md:min-w-[190px]">
      <button
        type="button"
        onClick={onToggle}
        className="flex h-[52px] w-full items-center justify-between rounded-[11px] bg-white px-4 text-[16px] font-normal text-gray-dark shadow-[0_1px_4px_rgba(0,0,0,0.08)]"
      >
        {label}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={isOpen ? "rotate-180 transition-transform" : "transition-transform"}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute z-20 mt-2 w-full rounded-[11px] bg-white p-3 shadow-[0_10px_30px_rgba(0,0,0,0.14)]">
          <input
            type="text"
            value={inputValue}
            onChange={(event) => onInputChange(event.target.value)}
            placeholder={placeholder}
            className="mb-3 h-10 w-full rounded-[7px] border border-gray-200 px-3 text-[14px] outline-none"
          />

          <div className="max-h-64 space-y-1 overflow-y-auto pr-1">
            {options.length === 0 ? (
              <p className="px-2 py-1 text-sm text-gray-light">Aucun résultat</p>
            ) : (
              options.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => onSelect(option)}
                  className="w-full rounded-md px-2 py-2 text-left text-[15px] text-gray-dark hover:bg-yellow"
                >
                  {option}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
