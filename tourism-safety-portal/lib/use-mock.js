"use client"

import useSWR from "swr"
import mock from "./mock-data"

const fetcher = async (key) => {
  // Simulate network delay
  await new Promise((r) => setTimeout(r, 200))
  return mock[key]
}

export default function useMock(key) {
  return useSWR(key, fetcher, { revalidateOnFocus: false })
}
