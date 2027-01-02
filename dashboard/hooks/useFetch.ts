"use client";

import { useEffect } from "react";
import { useQuery, UseQueryOptions } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "react-toastify";

type UseFetchProps<TData> = Pick<
  UseQueryOptions<TData>,
  "queryKey" | "queryFn" | "staleTime" | "enabled"
> & {
  errorMessage?: string;
};

export const useFetch = <TData>({
  queryKey,
  queryFn,
  staleTime = 5000,
  enabled = true,
  errorMessage = "Something went wrong.",
}: UseFetchProps<TData>) => {
  const query = useQuery({
    queryKey,
    queryFn,
    staleTime,
    enabled,
  });

  useEffect(() => {
    if (!query.isError) return;

    if (axios.isAxiosError(query.error)) {
      toast.error(
        query.error.response?.data?.message ??
          query.error.message ??
          errorMessage,
      );
    } else {
      toast.error(errorMessage);
    }
  }, [query.isError, query.error, errorMessage]);

  return query;
};
