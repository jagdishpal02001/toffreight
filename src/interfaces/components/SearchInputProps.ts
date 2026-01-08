import { Suggestion } from "./Suggestion";
import { Port } from "./Port";

export interface SearchInputProps {
    label: string;
    value: string;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    loading: boolean;
    suggestions: (Suggestion | Port)[];
    onSuggestionClick: (suggestion: Suggestion | Port) => void;
    citySelected: boolean;
    isPortSelected: boolean;
  }