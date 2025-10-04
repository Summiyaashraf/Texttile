import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ProductsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow pt-[80px] px-6 py-12 text-center">
        <h1 className="text-3xl font-bold text-blue-800 mb-4">Products Page</h1>
        <p className="text-gray-700">
          Detailed product list coming soon. You can browse our main categories on the home page.
        </p>
      </main>
      
      <Footer />
    </div>
  );
}
