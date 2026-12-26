function step(state, action) {
  if (action.type === "add") {
    state.cart[action.sku]++;
    state.saved = { ...state.cart };
  } else if (action.type === "clear") {
    state.cart = { notebook: 0, pencil: 0 };
    state.saved = { ...state.cart };
  } else if (action.type === "reload") {
    if (state.saved.notebook > 0) {
      state.cart = { notebook: state.saved.notebook, pencil: 0 };
    } else {
      state.cart = { notebook: 0, pencil: state.saved.pencil };
    }
  }
  return state;
}