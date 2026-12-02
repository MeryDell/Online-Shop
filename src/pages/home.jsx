import Hero from "../components/Hero";
import ProductList from "../components/ProductList";

function Home() {
  return (
    <div className="min-h-screen bg-[#090909] text-white">
      <main>
        <Hero />
        <ProductList />
      </main>
    </div>
  );
}

export default Home;
