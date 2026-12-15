import { Button } from "@/components/ui/button";
import { AlignCenter } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
   <main>
  
   <h1 className="text-center font-bold text-8xl">Florist Gump Flowers</h1>
   <Button className={"ml-150 mt-15 border-4 border-pink-200 font-extrabold"}  variant={"secondary"}>Shop now!</Button>
   
      
   </main>
  );
}
