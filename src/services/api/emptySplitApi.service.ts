import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { BASE_URL } from "@/core/consts/const";
import { RootState } from "@/stores/store";

import { Tags } from "../enum";

const baseQuery = fetchBaseQuery({
  baseUrl: BASE_URL,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.token;
    if (token) {
      headers.set("authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

export const emptySplitApi = createApi({
  baseQuery: baseQuery,
  tagTypes: Object.values(Tags),
  endpoints: () => ({}),
});
