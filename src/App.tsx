import { ShopProvider } from "@/store/shop";
import { Site } from "@/components/Site";

export default function App() {
  return (
    <ShopProvider>
      <Site />
    </ShopProvider>
  );
}
