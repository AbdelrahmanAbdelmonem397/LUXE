import { useAuth } from "@/context/AuthContext";
import { useOrders } from "@/context/OrderContext";
import { Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { User, Package, LogOut } from "lucide-react";

const Profile = () => {
  const { user, signOut, loading } = useAuth();
  const { orders } = useOrders();

  if (loading) {
    return (
      <main className="pt-20 section-padding">
        <div className="container mx-auto text-center py-20">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </main>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <main className="pt-20 section-padding">
      <div className="container mx-auto max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <p className="text-primary text-xs uppercase tracking-[0.4em] mb-4">My Account</p>
          <h1 className="font-display text-4xl font-bold text-foreground">
            <span className="italic text-gradient">Profile</span>
          </h1>
        </motion.div>

        {/* User Info */}
        <div className="border border-border p-6 bg-card mb-10">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 border border-primary/30 flex items-center justify-center">
              <User size={24} className="text-primary" />
            </div>
            <div>
              <p className="font-display font-semibold text-foreground">{user.email}</p>
              <p className="text-xs text-muted-foreground">Member since {new Date(user.created_at).toLocaleDateString()}</p>
            </div>
            <button onClick={signOut} className="ml-auto text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 text-sm">
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>

        {/* Order History */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <Package size={20} className="text-primary" />
            <h2 className="font-display text-2xl font-bold text-foreground">Order History</h2>
          </div>

          {orders.length === 0 ? (
            <div className="border border-border p-10 text-center bg-card">
              <p className="text-muted-foreground mb-4">You haven't placed any orders yet.</p>
              <Link to="/products" className="btn-primary inline-block">Start Shopping</Link>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => (
                <div key={order.id} className="border border-border bg-card overflow-hidden">
                  <div className="p-4 border-b border-border flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">Order #{order.id.slice(0, 8)}</p>
                      <p className="text-xs text-muted-foreground">{new Date(order.date).toLocaleDateString()} — {new Date(order.date).toLocaleTimeString()}</p>
                    </div>
                    <p className="font-display font-bold text-primary">${order.total.toFixed(2)}</p>
                  </div>
                  <div className="p-4">
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                      {order.items.map((item) => (
                        <Link to={`/product/${item.product.id}`} key={item.product.id} className="group">
                          <div className="aspect-square overflow-hidden bg-secondary mb-2">
                            <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                          </div>
                          <p className="text-xs font-display font-medium truncate text-foreground group-hover:text-primary transition-colors">{item.product.name}</p>
                          <p className="text-[10px] text-muted-foreground">Qty: {item.quantity} — ${(item.product.price * item.quantity).toFixed(2)}</p>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default Profile;
