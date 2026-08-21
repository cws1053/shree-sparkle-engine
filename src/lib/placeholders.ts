import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const STOCK_IMAGES: Record<string, string> = {
  "ruby-manik-stone": "/__l5e/assets-v1/0b042509-f3c7-4730-9cf6-71e5ef7f8450/ruby-stock.jpg",
  "emerald-panna-stone": "/__l5e/assets-v1/d8f7dd57-318d-4964-a6f7-a3fca1476f89/emerald-stock.jpg",
  "yellow-sapphire-pukhraj-stone": "/__l5e/assets-v1/0226d996-c14e-4025-af54-475ef0861ffb/pukhraj-stock.jpg",
  "blue-sapphire-neelam-stone": "/__l5e/assets-v1/d2a4bd88-e70b-42e7-9696-44efb864a30d/neelam-stock.jpg",
  "red-coral-moonga-stone": "/__l5e/assets-v1/ccd3873c-53c8-44c9-98b4-9ac77fb02edd/moonga-stock.jpg",
  "pearl-moti-stone": "/__l5e/assets-v1/dd79035d-4d9e-4515-af39-2d3b9ef9a3b9/moti-stock.jpg",
  "hessonite-gomed-stone": "/__l5e/assets-v1/0226d996-c14e-4025-af54-475ef0861ffb/pukhraj-stock.jpg",
  "cats-eye-lahsuniya-stone": "/__l5e/assets-v1/d8f7dd57-318d-4964-a6f7-a3fca1476f89/emerald-stock.jpg",
  "diamond-heera-stone": "/__l5e/assets-v1/dd79035d-4d9e-4515-af39-2d3b9ef9a3b9/moti-stock.jpg",
  "rudraksha": "/__l5e/assets-v1/b40b7c00-799a-49fe-b424-f1d62489f6fb/rudraksha-stock.jpg"
};

export const getPlaceholder = (category: string) => STOCK_IMAGES[category] || STOCK_IMAGES["rudraksha"];
