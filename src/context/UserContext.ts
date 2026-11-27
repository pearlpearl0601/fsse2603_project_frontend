import {createContext} from "react";
import type {UserData} from "../data/user/userData.type.ts";

export const UserContext = createContext<UserData | null | undefined>(undefined);

