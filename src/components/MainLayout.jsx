import { Outlet } from "react-router";
import { useEffect, useState } from "react";

import Header from "./Header";
import Footer from "./Footer";
import ShoppingBag from "../pages/ShoppingBag";

function MainLayout() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  function addToCart(product, selectedSize) {
    setCart((items) => [...items, {
      ...product,
      selectedSize: selectedSize ?? product.selectedSize ?? "One Size",
    }]);
  }

  function removeFromCart(index) {
    setCart((items) => items.filter((_, itemIndex) => itemIndex !== index));
  }

  function registerUser(fullName, email) {
    setCurrentUser({ fullName: fullName.trim(), email: email.trim() });
    return "";
  }

  function loginUser(email) {
    if (!currentUser || currentUser.email.toLowerCase() !== email.trim().toLowerCase()) {
      return "No account was found for this email. Please register first.";
    }
    return "";
  }

  function logoutUser() {
    setCurrentUser(null);
  }

  const outletContext = {
    cart,
    addToCart,
    openCart: () => setIsCartOpen(true),
    currentUser,
    registerUser,
    loginUser,
    logoutUser,
  };
  useEffect(() => {
    if (!isCartOpen) return;

    function closeOnEscape(event) {
      if (event.key === "Escape") setIsCartOpen(false);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isCartOpen, setIsCartOpen]);

  return (
    <div className="flex min-h-screen flex-col bg-[#090909] text-white">
      <Header cartCount={cart.length} onOpenCart={() => setIsCartOpen(true)} />

      <main className="flex-1 bg-[#090909]">
        <Outlet context={outletContext} />
      </main>

      <Footer />

      {isCartOpen && (
        <div
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsCartOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-dialog-title"
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#d7c1a5]/20 bg-[#0b0a0a] shadow-[0_25px_100px_rgba(0,0,0,0.75)]"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-7">
              <div>
                <p className="text-[9px] uppercase tracking-[0.24em] text-[#c8ae8d]">Your selection</p>
                <h2 id="cart-dialog-title" className="mt-1 font-serif text-2xl text-[#eadbc7]">Shopping bag</h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close shopping bag"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-xl text-white/60 transition hover:border-[#c8ae8d]/40 hover:text-white"
              >
                ×
              </button>
            </div>
            <ShoppingBag cart={cart} removeFromCart={removeFromCart} onClose={() => setIsCartOpen(false)} />
          </div>
        </div>
      )}
    </div>
  );
}

export default MainLayout;
