import { createFileRoute } from '@tanstack/react-router'
import LoginPage from "../../ui/page/loginPage";

export const Route = createFileRoute("/login/login")({
  component: LoginPage,
})

