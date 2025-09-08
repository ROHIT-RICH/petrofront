import { createSelector } from "reselect";

const selectProducts = (state) => {
  console.log("state.products.items:", state.products?.items);
  return state.products?.items ?? [];
};

const selectFavIds = (state) => {
  console.log("state.favorites.ids:", state.favorites?.ids);
  return state.favorites?.ids ?? [];
};

export const selectFavProducts = createSelector(
  [selectProducts, selectFavIds],
  (products, favIds) => {
    const favProducts = products.filter((p) => favIds.includes(String(p._id)));
    console.log("Filtered favProducts:", favProducts);
    return favProducts;
  }
);
