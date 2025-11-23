import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { products } from '@/lib/products';
import ProductCard from '@/components/ProductCard';

const Home = () => {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[hsl(var(--hero-gradient-start))] to-[hsl(var(--hero-gradient-end))] text-primary-foreground">
        <div className="container mx-auto px-4 py-24 md:py-32">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Curated Home Essentials
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Discover thoughtfully crafted pieces that bring warmth and character to your space.
            </p>
            <Link to="/products">
              <Button size="lg" variant="secondary" className="text-lg px-8">
                Shop Collection
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Products</h2>
            <p className="text-lg text-muted-foreground">
              Handpicked favorites from our collection
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center">
            <Link to="/products">
              <Button size="lg" variant="outline">
                View All Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-24 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Crafted with Care</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Every piece in our collection is carefully selected for its quality, design, and sustainability. 
              We believe in creating spaces that inspire and endure.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
