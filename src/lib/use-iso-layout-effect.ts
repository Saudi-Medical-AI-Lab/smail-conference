import { useEffect, useLayoutEffect } from "react";

/** Runs before paint in the browser and as a plain effect on the server, so pre-rendering stays quiet. */
export const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
