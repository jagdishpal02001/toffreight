"use client";
import type React from "react";
import {
  TextField,
  CircularProgress,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import { Place } from "@mui/icons-material";
import type { SearchInputProps } from "@/interfaces/components/SearchInputProps";
import styles from "../styles/SearchInput.module.css";
import { countriesFlag } from "@/Helpers/CountriesFlag";
import Image from "next/image";
import AnchorIcon from "@mui/icons-material/Anchor";

const SearchInput: React.FC<SearchInputProps> = ({
  label,
  value,
  onChange,
  loading,
  suggestions,
  onSuggestionClick,
  citySelected,
  isPortSelected,
}) => {
  return (
    <div className={styles.searchInputContainer}>
      <TextField
        label={label}
        value={value}
        onChange={onChange}
        fullWidth
        variant="outlined"
        placeholder="City/Terminal/Zip Code etc."
        InputProps={{
          startAdornment: isPortSelected ? (
            <AnchorIcon className={styles.inputIcon} />
          ) : (
            <Place className={styles.inputIcon} />
          ),
        }}
      />

      {(loading || suggestions?.length > 0) && (
        <List className={styles.suggestionsList}>
          {loading ? (
            <ListItem>
              <CircularProgress size={20} />
            </ListItem>
          ) : suggestions.length > 0 ? (
            suggestions?.map((suggestion, index) => (
              <ListItem key={index}>
                <ListItemButton onClick={() => onSuggestionClick(suggestion)}>
                  {"counrty_code" in suggestion && (
                    <Image
                      className={"mr-1"}
                      src={countriesFlag[suggestion.counrty_code]}
                      alt={suggestion.counrty_code}
                      width={30}
                      height={20}
                    />
                  )}
                  {"port_id" in suggestion && (
                    <AnchorIcon className={"mr-1"} width={30} height={20} />
                  )}
                  <ListItemText
                    primary={
                      "city" in suggestion
                        ? `${suggestion.city}, ${suggestion.country}`
                        : `${suggestion.name}`
                    }
                  />
                </ListItemButton>
              </ListItem>
            ))
          ) : (
            <ListItem>
              <ListItemText
                primary={`No ${citySelected ? "ports" : "cities"} found`}
              />
            </ListItem>
          )}
        </List>
      )}
    </div>
  );
};

export default SearchInput;
