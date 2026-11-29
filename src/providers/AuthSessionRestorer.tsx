"use client";

import { useEffect, useRef } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/lib/store";
import { setAuthUser } from "@/lib/store/authSlice";
import { API_ROUTES } from "@/constants/api";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export function AuthSessionRestorer() {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const attemptedRef = useRef(false);

  useEffect(() => {
    if (isAuthenticated || attemptedRef.current) {
      return;
    }

    attemptedRef.current = true;

    const restoreSession = async () => {
      try {
        const response = await axios.post(
          `${API_BASE_URL}${API_ROUTES.AUTH.REFRESH_TOKEN}`,
          {},
          {
            timeout: 10000,
            withCredentials: true,
          },
        );

        const data = response?.data?.data;
        if (data?.accessToken && data?.user) {
          dispatch(
            setAuthUser({
              accessToken: data?.accessToken,
              user: data?.user,
            }),
          );
        }
      } catch {
        // Silently ignore if guest or no active refresh cookie
      }
    };

    restoreSession();
  }, [isAuthenticated, dispatch]);

  return null;
}
