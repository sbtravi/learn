import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartExperience from '@/components/CartExperience';

export const metadata = {
  title: 'Shopping cart',
  description: 'Review items in your shopping cart.',
};

export default function CartPage() {
  return (
    <>
      <Navbar active="/cart" />
      <main className="page cart-page">
        <CartExperience />
      </main>
      <Footer />
    </>
  );
}
