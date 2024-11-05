import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseUrl = process.env.NEXT_PUBLIC_API_SERVER;
const baseQuery = fetchBaseQuery({
  baseUrl: baseUrl,
});

export const api = createApi({
  tagTypes: [],
  baseQuery,
  endpoints: () => {
    return {};
  },
});
