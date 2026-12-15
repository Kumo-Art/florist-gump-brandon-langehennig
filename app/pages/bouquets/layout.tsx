interface BouquetLayouts {
    children: React.ReactNode;
}
const layout = ({children}: BouquetLayouts) => {
  return (
    <main >
         <h1 className="font-bold text-center text-8xl mb-10">Bouquets</h1>
         <div className="grid grid-cols-3 gap-5">
         {children}
         </div>
    </main>
  )
}

export default layout