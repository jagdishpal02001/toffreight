"use client";

import React, { useContext, useReducer, useEffect, useState } from "react";
import axios from "axios";
import { DirectionsBoat, Search } from "@mui/icons-material";
import {
  Button,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  TextField,
  Autocomplete,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import SearchResults from "./SearchResults";
import FreightSearchAnimation from "@/components/FreightSearchAnimation";
import SearchInput from "./SearchInput";
import { reducer, initialState } from "../reducers/searchReducer";
import type { Suggestion } from "@/interfaces/components/Suggestion";
import type { Port } from "@/interfaces/components/Port";
import styles from "../styles/SearchTab.module.css";
import { format, parse } from "date-fns";
import type { SelectChangeEvent } from "@mui/material/Select";
import UserContext from "@/contexts/UserContext/UserContext";
import ApiContext from "@/contexts/APIContext/ApiContext";
import { useRouter } from "next/navigation";
import { APIEndpoints, UserRoles } from "@/Helpers/Constants";
import SwapHorizontalCircleOutlinedIcon from "@mui/icons-material/SwapHorizontalCircleOutlined";
import { Exo } from "next/font/google";
const ExoFont = Exo({
  weight: "400",
  subsets: ["latin"],
});

interface User {
  id: string;
  name: string;
  email: string;
  role?: string;
}

// interface OrderRequest {
//   containerType: string;
//   from: string;
//   to: string;
//   scheduledDate: string;
//   provider: string;
//   estPrice: number;
//   userId?: string;
// }

const SearchTab: React.FC = () => {
  const { user } = useContext(UserContext);
  const { CallAPIEndpoint } = useContext(ApiContext);
  const router = useRouter();
  const API_URL = process.env.NEXT_PUBLIC_APIURL;
  const [state, dispatch] = useReducer(reducer, initialState);
  const [users, setUsers] = useState<User[]>([]);
  const [usersLoading, setUsersLoading] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  useEffect(() => {
    if (user && (user.role === "admin" || user.role === "super_admin")) {
      setUsersLoading(true);
      CallAPIEndpoint({
        name: APIEndpoints.getAllUsers,
        method: "GET",
        useAuth: true,
      })
        .then((resp: User[]) => {
          setUsers(resp);
          setUsersLoading(false);
        })
        .catch((err) => {
          console.error(err);
          setUsersLoading(false);
        });
    }
  }, [CallAPIEndpoint, user]);

  const fetchAutocomplete = async (value: string, type: "from" | "to") => {
    const actionType = type === "from" ? "UPDATE_FROM" : "UPDATE_TO";
    dispatch({ type: actionType, payload: { loading: true } });
    try {
      const { data } = await axios.get(
        `${API_URL}/search/autocomplete/${value}`,
      );
      dispatch({
        type: actionType,
        payload: { suggestions: data, loading: false },
      });
    } catch (error) {
      console.error(error);
      dispatch({ type: actionType, payload: { loading: false } });
    }
  };

  const fetchGeocode = async (
    place_id: string,
    country_code: string,
    type: "from" | "to",
  ) => {
    const actionType = type === "from" ? "UPDATE_FROM" : "UPDATE_TO";
    dispatch({ type: actionType, payload: { loading: true } });
    try {
      const { data } = await axios.get(
        `${API_URL}/search/geocode/${place_id}/${country_code}`,
      );
      dispatch({
        type: actionType,
        payload: { portSuggestions: data.country_ports, loading: false },
      });
    } catch (error) {
      console.error(error);
      dispatch({ type: actionType, payload: { loading: false } });
    }
  };

  const handleInputChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "from" | "to",
  ) => {
    const value = e.target.value;
    const actionType = type === "from" ? "UPDATE_FROM" : "UPDATE_TO";
    dispatch({
      type: actionType,
      payload: {
        value,
        suggestions: [],
        portSuggestions: [],
        selectedPort: null,
        citySelected: false,
      },
    });
    if (value.length >= 3) {
      await fetchAutocomplete(value, type);
    }
  };

  const handleCitySelection = async (
    citySuggestion: Suggestion,
    type: "from" | "to",
  ) => {
    const actionType = type === "from" ? "UPDATE_FROM" : "UPDATE_TO";
    dispatch({
      type: actionType,
      payload: {
        value: citySuggestion.city,
        suggestions: [],
        citySelected: true,
      },
    });
    await fetchGeocode(
      citySuggestion.place_id,
      citySuggestion.counrty_code,
      type,
    );
  };

  const handlePortSelection = (port: Port, type: "from" | "to") => {
    const actionType = type === "from" ? "UPDATE_FROM" : "UPDATE_TO";
    dispatch({
      type: actionType,
      payload: { value: port.name, portSuggestions: [], selectedPort: port },
    });
  };

  const handleSuggestionClick = (
    suggestion: Suggestion | Port,
    type: "from" | "to",
  ) => {
    if ("city" in suggestion) {
      handleCitySelection(suggestion, type);
    } else {
      handlePortSelection(suggestion, type);
    }
  };

  const handleDateChange = (newDate: Date | null) => {
    if (newDate) {
      const formattedDate = format(newDate, "yyyy-MM-dd");
      dispatch({ type: "UPDATE_DATE", payload: formattedDate });
    } else {
      dispatch({ type: "UPDATE_DATE", payload: null });
    }
  };

  const hanldeSwapClick = () => {
    dispatch({ type: "SWAP" });
  };

  const handleShippingTypeChange = (event: SelectChangeEvent<string>) => {
    dispatch({ type: "UPDATE_SHIPPING_TYPE", payload: event.target.value });
  };

  const handleSearchClick = async () => {
    const { from, to, selectedDate, shippingType } = state;
    if (!from.selectedPort || !to.selectedPort || !selectedDate) {
      alert("Please select From port, To port, and date");
      return;
    }
    const postData = {
      includedServices: "d2d",
      portToFees: false,
      shippingType: shippingType,
      pointIdFrom: from.selectedPort.id,
      pointIdTo: to.selectedPort.id,
      date: selectedDate,
      container: "ST20",
    };
    dispatch({ type: "UPDATE_SEARCH", payload: { loading: true } });
    try {
      const response = await axios.post(`${API_URL}/search/`, postData);
      dispatch({
        type: "UPDATE_SEARCH",
        payload: {
          results: response.data.data,
          showResults: true,
          loading: false,
        },
      });
    } catch (error) {
      console.error(error);
      dispatch({ type: "UPDATE_SEARCH", payload: { loading: false } });
    }
  };

  async function generateOrderReq(provider: string, price: number) {
    const orderData = {
      containerType: state.shippingType,
      from: state.from.value,
      to: state.to.value,
      scheduledDate: new Date(state.selectedDate as string).toISOString(),
      provider: provider,
      estPrice: price,
      ...(selectedUser && { userId: selectedUser.id }),
    };
    if (!user?.email) {
      localStorage?.setItem("uncOrder", JSON.stringify(orderData));
      router.push("/login");
    } else {
      CallAPIEndpoint({
        method: "POST",
        name: APIEndpoints.createNewOrder,
        useAuth: true,
        data: orderData,
      })
        .then(() => {
          router.push(
            user.role === UserRoles.admin || user.role === UserRoles.superAdmin
              ? "/all-orders"
              : "/orders",
          );
        })
        .catch((err) => {
          console.error(err);
        });
    }
  }

  return (
    <div
      className={`${styles.searchTabContainer} ${ExoFont.style}`}
      style={ExoFont.style}
    >
      <div className={styles.searchForm}>
        <div className={styles.inputGroup}>
          <SearchInput
            label="From"
            value={state.from.value}
            onChange={(e) => handleInputChange(e, "from")}
            loading={state.from.loading}
            suggestions={
              state.from.citySelected
                ? state.from.portSuggestions
                : state.from.suggestions
            }
            onSuggestionClick={(s) => handleSuggestionClick(s, "from")}
            citySelected={state.from.citySelected}
            isPortSelected={Boolean(state.from.selectedPort)}
          />
          <Button
            className={`${styles.swapButton} m-2 h-0 min-w-0 self-center border-none`}
            onClick={hanldeSwapClick}
          >
            <SwapHorizontalCircleOutlinedIcon
              sx={{ fontSize: 40, color: "black", margin: "0px 10px" }}
            />
          </Button>
          <SearchInput
            label="To"
            value={state.to.value}
            onChange={(e) => handleInputChange(e, "to")}
            loading={state.to.loading}
            suggestions={
              state.to.citySelected
                ? state.to.portSuggestions
                : state.to.suggestions
            }
            onSuggestionClick={(s) => handleSuggestionClick(s, "to")}
            citySelected={state.to.citySelected}
            isPortSelected={Boolean(state.to.selectedPort)}
          />
        </div>
        <div className={styles.inputGroup}>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DatePicker
              label="Date"
              value={
                state.selectedDate
                  ? parse(state.selectedDate, "yyyy-MM-dd", new Date())
                  : null
              }
              onChange={handleDateChange}
              minDate={new Date()} // Disallow previous dates
              slotProps={{
                textField: {
                  fullWidth: true,
                },
              }}
            />
          </LocalizationProvider>
          <FormControl fullWidth>
            <InputLabel
              id="shipping-type-label"
              style={{ backgroundColor: "white", padding: "0px 5px" }}
            >
              Shipping Type
            </InputLabel>
            <Select
              labelId="shipping-type-label"
              value={state.shippingType}
              onChange={handleShippingTypeChange}
              startAdornment={<DirectionsBoat sx={{ marginRight: "8px" }} />}
            >
              <MenuItem value="FCL">Full Container Load</MenuItem>
              <MenuItem value="LCL">Less Container Load</MenuItem>
              <MenuItem value="BULK">Bulk</MenuItem>
            </Select>
          </FormControl>
          {user &&
            (user.role === UserRoles.admin ||
              user.role === UserRoles.superAdmin) && (
              <FormControl fullWidth>
                <Autocomplete
                  options={users}
                  getOptionLabel={(option) =>
                    `${option.name} (${option.email})`
                  }
                  loading={usersLoading}
                  value={selectedUser}
                  onChange={(event, newValue) => setSelectedUser(newValue)}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Select User"
                      variant="outlined"
                    />
                  )}
                />
              </FormControl>
            )}
        </div>
        <Button
          variant="contained"
          fullWidth
          onClick={handleSearchClick}
          disabled={
            !state.from.selectedPort ||
            !state.to.selectedPort ||
            !state.selectedDate ||
            state.search.loading
          }
          startIcon={<Search />}
          className={`${styles.searchButton} bg-black text-white`}
        >
          Search
        </Button>
      </div>
      {state.search.loading ? (
        <div className="m-3">
          <FreightSearchAnimation />
        </div>
      ) : (
        state.search.showResults &&
        state.search.results && (
          <SearchResults
            data={state.search.results}
            generateOrder={generateOrderReq}
            selectedUserId={selectedUser ? selectedUser.id : undefined}
          />
        )
      )}
    </div>
  );
};

export default SearchTab;
