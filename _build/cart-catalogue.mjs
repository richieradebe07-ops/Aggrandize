// What the cart can sell, taken from data.mjs. Used by the cart page and by
// /api/checkout, so both always work from the same prices.
import { PACKAGES, ADD_ONS, MAINTENANCE_PLANS, COMPANY } from "./data.mjs";

const rand = (price) => Number(price.replace(/[^\d]/g, ""));

export const CATALOGUE = {
  packages: PACKAGES.map((p) => ({ id: p.id, name: p.name, price: rand(p.price), delivery: p.delivery })),
  addons: ADD_ONS.map((a) => ({ id: a.id, name: a.name, price: rand(a.price), max: a.max || 1 })),
  plans: MAINTENANCE_PLANS.map((p) => ({ id: p.id, name: p.name, price: rand(p.price) })),
  // End of the last day, South African time.
  offerEndsAt:
    COMPANY.foundingSpotsRemaining > 0 && COMPANY.foundingOfferEnds
      ? Date.parse(`${COMPANY.foundingOfferEnds} 23:59:59 GMT+0200`)
      : null,
  whatsapp: COMPANY.whatsapp,
};
