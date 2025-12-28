import { usefetch } from "../Hook/usefetch"

const Products = () => {
  const {data : products,error,loading}=usefetch('https://api.escuelajs.co/api/v1/products');
  return (
    <>
    <div className="bg-blue-400 h-min-screen p-8 text-zinc-100">
      <h1 className="text-4xl font-black text-center font-white">PRODUCTS</h1></div>
    {loading && (
      <div className="flex flex-col items-center justify-center h-64"><h1 className="text-blue-400 text-3xl">FETCHING DATA....</h1></div>
    )}{
      error && (
      <div className="flex flex-col items-center justify-center h-64"><h1 className="text-blue-400 text-3xl">FETCH ERROR {error}</h1></div>
      )
    }
    {!loading && !error && products &&(
      <div className="p-2 grid grid-cols-1 md:grid-cols-4 gap-6 ">
        {products.map((p) => (
          <div key={p.id} className="bg-white rounded shadow-lg overflow-hidden border border-blue-500">
            <div className="p-4 flex justify-center items-center h-60">
              <img 
                src={p.images[0]} 
                alt={p.title} 
                className="max-h-full max-w-full object-contain" 
              />
            </div>
            <div className="p-4 bg-blue-400">
                <p className="text-center font-bold text-white">{p.title}</p>
                <p className="text-white">Price : <button className="bg-blue-800 p-1 rounded">$ {p.price}</button></p>
            </div>
          </div>
        ))}
      </div>
    )}
    </>
  )
}

export default Products