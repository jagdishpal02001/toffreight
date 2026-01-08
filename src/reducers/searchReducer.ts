// searchReducer.ts
import { SearchResultsType } from "@/interfaces/components/SearchComponent";
import { Port } from "@/interfaces/components/Port";
import { Suggestion } from "@/interfaces/components/Suggestion";

export interface State {
  from: {
    value: string;
    suggestions: Suggestion[];
    portSuggestions: Port[];
    citySelected: boolean;
    selectedPort: Port | null;
    loading: boolean;
  };
  to: {
    value: string;
    suggestions: Suggestion[];
    portSuggestions: Port[];
    citySelected: boolean;
    selectedPort: Port | null;
    loading: boolean;
  };
  selectedDate: string | null;
  shippingType: string;
  search: {
    loading: boolean;
    showResults: boolean;
    results: SearchResultsType["data"] | null;
  };
}

export type Action =
  | { type: "UPDATE_FROM"; payload: Partial<State["from"]> }
  | { type: "UPDATE_TO"; payload: Partial<State["to"]> }
  | { type: "UPDATE_DATE"; payload: string | null }
  | { type: "UPDATE_SHIPPING_TYPE"; payload: string }
  | { type: "UPDATE_SEARCH"; payload: Partial<State["search"]> }
  | { type: "SWAP" };

export const initialState: State = {
  from: {
    value: "",
    suggestions: [],
    portSuggestions: [],
    citySelected: false,
    selectedPort: null,
    loading: false,
  },
  to: {
    value: "",
    suggestions: [],
    portSuggestions: [],
    citySelected: false,
    selectedPort: null,
    loading: false,
  },
  selectedDate: "",
  shippingType: "FCL",
  search: {
    loading: false,
    showResults: false,
    results: null,
  },
};

export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "UPDATE_FROM":
      return { ...state, from: { ...state.from, ...action.payload } };
    case "UPDATE_TO":
      return { ...state, to: { ...state.to, ...action.payload } };
    case "UPDATE_DATE":
      return { ...state, selectedDate: action.payload };
    case "UPDATE_SHIPPING_TYPE":
      return { ...state, shippingType: action.payload };
    case "UPDATE_SEARCH":
      return { ...state, search: { ...state.search, ...action.payload } };
    case "SWAP":
      return { ...state, from: { ...state.to }, to: { ...state.from } };
    default:
      return state;
  }
}
