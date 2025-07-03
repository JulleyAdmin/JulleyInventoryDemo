import { redirect } from "next/navigation"

export default function Home() {
  // Redirect to the inventory dashboard as the default landing page
  redirect("/inventory")
}
