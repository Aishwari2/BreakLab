function step(state, action) {
  if (action.type === "add") {
    state.cart[action.sku]++;
    state.saved = { ...state.cart };
  } else if (action.type === "clear") {
    state.cart = { notebook: 0, pencil: 0 };
    state.saved = { ...state.cart };
  } else if (action.type === "reload") {
    state.cart = {
      notebook: state.saved.notebook > 0 ? 1 : 0,
      pencil: state.saved.pencil > 0 ? 1 : 0
    };
  }
  return state;
}