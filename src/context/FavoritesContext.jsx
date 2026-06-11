import { createContext, useContext, useReducer } from "react";

const FavoritesContext = createContext();

const initialState = {
  favorites: [],
};

function favoritesReducer(state, action) {
  switch (action.type) {
    case "ADD_RECIPE":
      if (state.favorites.find((r) => r.id === action.payload.id)) {
        return state;
      }
      return {
        ...state,
        favorites: [...state.favorites, { ...action.payload, tried: false }],
      };

    case "REMOVE_RECIPE":
      return {
        ...state,
        favorites: state.favorites.filter((r) => r.id !== action.payload),
      };

    case "TOGGLE_TRIED":
      return {
        ...state,
        favorites: state.favorites.map((r) =>
          r.id === action.payload ? { ...r, tried: !r.tried } : r
        ),
      };

    default:
      return state;
  }
}

export function FavoritesProvider({ children }) {
  const [state, dispatch] = useReducer(favoritesReducer, initialState);

  const addRecipe = (recipe) => dispatch({ type: "ADD_RECIPE", payload: recipe });
  const removeRecipe = (id) => dispatch({ type: "REMOVE_RECIPE", payload: id });
  const toggleTried = (id) => dispatch({ type: "TOGGLE_TRIED", payload: id });

  return (
    <FavoritesContext.Provider value={{ ...state, addRecipe, removeRecipe, toggleTried }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}