import { useState } from "react";
import { useCart } from "@/hooks/useCart";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ChevronLeft, Check } from "lucide-react";
import { toast } from "sonner";

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const [currentStep, setCurrentStep] = useState<"shipping" | "payment" | "confirmation">("shipping");
  const [isProcessing, setIsProcessing] = useState(false);

  // Form States
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    street: "",
    city: "",
    postalCode: "",
    country: "Deutschland",
    shippingMethod: "standard",
    paymentMethod: "credit-card",
  });

  const shippingCost = cart.total >= 50 ? 0 : 5.99;
  const totalPrice = cart.total + shippingCost;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.email ||
      !formData.street ||
      !formData.city ||
      !formData.postalCode
    ) {
      toast.error("Bitte füllen Sie alle erforderlichen Felder aus.");
      return;
    }

    setCurrentStep("payment");
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment processing
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Clear cart and show confirmation
      clearCart();
      setCurrentStep("confirmation");
      toast.success("Bestellung erfolgreich aufgegeben!");
    } catch (error) {
      toast.error("Zahlungsverarbeitung fehlgeschlagen. Bitte versuchen Sie es erneut.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (cart.items.length === 0 && currentStep !== "confirmation") {
    return (
      <div className="min-h-screen bg-white">
        {/* Navigation */}
        <nav className="sticky top-0 z-40 bg-white border-b border-border">
          <div className="container flex items-center h-16">
            <Link href="/">
              <a className="text-xl font-bold text-primary">Ø NØRA</a>
            </Link>
          </div>
        </nav>

        {/* Empty Cart */}
        <div className="container py-20">
          <div className="max-w-md mx-auto text-center">
            <h1 className="text-3xl font-bold mb-4">Warenkorb ist leer</h1>
            <p className="text-muted-foreground mb-8">
              Fügen Sie Produkte hinzu, um mit dem Checkout zu beginnen.
            </p>
            <Link href="/classic-collection">
              <Button className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-semibold">
                Zum Produkt
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-white border-b border-border">
        <div className="container flex items-center h-16">
          <Link href="/">
            <a className="text-xl font-bold text-primary">Ø NØRA</a>
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left: Checkout Form */}
          <div className="lg:col-span-2">
            {/* Progress Steps */}
            <div className="flex items-center justify-between mb-12">
              <div className="flex items-center gap-4">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    currentStep === "shipping" || currentStep === "payment" || currentStep === "confirmation"
                      ? "bg-primary text-white"
                      : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {currentStep === "confirmation" ? <Check className="w-6 h-6" /> : "1"}
                </div>
                <span className="font-semibold">Versand</span>
              </div>
              <div className="flex-1 h-1 bg-border mx-4" />
              <div className="flex items-center gap-4">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    currentStep === "payment" || currentStep === "confirmation"
                      ? "bg-primary text-white"
                      : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {currentStep === "confirmation" ? <Check className="w-6 h-6" /> : "2"}
                </div>
                <span className="font-semibold">Zahlung</span>
              </div>
            </div>

            {/* Shipping Form */}
            {currentStep === "shipping" && (
              <form onSubmit={handleShippingSubmit} className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-6">Versandadresse</h2>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Vorname *</label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Max"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Nachname *</label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Mustermann"
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-semibold mb-2">E-Mail *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="max@example.com"
                    />
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-semibold mb-2">Telefon</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="+49 123 456789"
                    />
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-semibold mb-2">Straße *</label>
                    <input
                      type="text"
                      name="street"
                      value={formData.street}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Hauptstraße 123"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Postleitzahl *</label>
                      <input
                        type="text"
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleInputChange}
                        className="w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="10115"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Stadt *</label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Berlin"
                      />
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="block text-sm font-semibold mb-2">Land</label>
                    <select
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option>Deutschland</option>
                      <option>Österreich</option>
                      <option>Schweiz</option>
                    </select>
                  </div>
                </div>

                {/* Shipping Methods */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Versandart</h3>
                  <div className="space-y-3">
                    <label className="flex items-center p-4 border border-border rounded-lg cursor-pointer hover:bg-secondary/50 transition">
                      <input
                        type="radio"
                        name="shippingMethod"
                        value="standard"
                        checked={formData.shippingMethod === "standard"}
                        onChange={handleInputChange}
                        className="w-4 h-4"
                      />
                      <div className="ml-4 flex-1">
                        <p className="font-semibold">Standardversand</p>
                        <p className="text-sm text-muted-foreground">3-5 Werktage</p>
                      </div>
                      <span className="font-semibold">€5,99</span>
                    </label>
                    <label className="flex items-center p-4 border border-border rounded-lg cursor-pointer hover:bg-secondary/50 transition">
                      <input
                        type="radio"
                        name="shippingMethod"
                        value="express"
                        checked={formData.shippingMethod === "express"}
                        onChange={handleInputChange}
                        className="w-4 h-4"
                      />
                      <div className="ml-4 flex-1">
                        <p className="font-semibold">Expressversand</p>
                        <p className="text-sm text-muted-foreground">1-2 Werktage</p>
                      </div>
                      <span className="font-semibold">€12,99</span>
                    </label>
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-4 pt-6 border-t">
                  <Link href="/classic-collection">
                    <Button variant="outline" className="flex-1 h-12">
                      <ChevronLeft className="w-4 h-4 mr-2" />
                      Zurück
                    </Button>
                  </Link>
                  <Button type="submit" className="flex-1 h-12 bg-primary hover:bg-primary/90 text-white font-semibold">
                    Weiter zur Zahlung
                  </Button>
                </div>
              </form>
            )}

            {/* Payment Form */}
            {currentStep === "payment" && (
              <form onSubmit={handlePaymentSubmit} className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-6">Zahlungsmethode</h2>

                  <div className="space-y-3 mb-6">
                    <label className="flex items-center p-4 border-2 border-primary bg-primary/5 rounded-lg cursor-pointer">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="credit-card"
                        checked={formData.paymentMethod === "credit-card"}
                        onChange={handleInputChange}
                        className="w-4 h-4"
                      />
                      <span className="ml-4 font-semibold">Kreditkarte</span>
                    </label>
                    <label className="flex items-center p-4 border border-border rounded-lg cursor-pointer hover:bg-secondary/50 transition">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="paypal"
                        checked={formData.paymentMethod === "paypal"}
                        onChange={handleInputChange}
                        className="w-4 h-4"
                      />
                      <span className="ml-4 font-semibold">PayPal</span>
                    </label>
                    <label className="flex items-center p-4 border border-border rounded-lg cursor-pointer hover:bg-secondary/50 transition">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="bank-transfer"
                        checked={formData.paymentMethod === "bank-transfer"}
                        onChange={handleInputChange}
                        className="w-4 h-4"
                      />
                      <span className="ml-4 font-semibold">Banküberweisung</span>
                    </label>
                  </div>

                  {formData.paymentMethod === "credit-card" && (
                    <div className="bg-secondary/50 p-6 rounded-lg mb-6">
                      <p className="text-sm text-muted-foreground mb-4">
                        Dies ist eine Demo-Checkout. Verwenden Sie die Testkarte: 4242 4242 4242 4242
                      </p>
                      <div className="space-y-4">
                        <input
                          type="text"
                          placeholder="Kartennummer"
                          className="w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                          defaultValue="4242 4242 4242 4242"
                        />
                        <div className="grid grid-cols-2 gap-4">
                          <input
                            type="text"
                            placeholder="MM/YY"
                            className="w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                            defaultValue="12/25"
                          />
                          <input
                            type="text"
                            placeholder="CVC"
                            className="w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                            defaultValue="123"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Buttons */}
                <div className="flex gap-4 pt-6 border-t">
                  <Button
                    type="button"
                    onClick={() => setCurrentStep("shipping")}
                    variant="outline"
                    className="flex-1 h-12"
                  >
                    <ChevronLeft className="w-4 h-4 mr-2" />
                    Zurück
                  </Button>
                  <Button
                    type="submit"
                    disabled={isProcessing}
                    className="flex-1 h-12 bg-primary hover:bg-primary/90 text-white font-semibold disabled:opacity-50"
                  >
                    {isProcessing ? "Verarbeitung..." : "Bestellung abschließen"}
                  </Button>
                </div>
              </form>
            )}

            {/* Confirmation */}
            {currentStep === "confirmation" && (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                  <Check className="w-8 h-8 text-green-600" />
                </div>
                <h2 className="text-3xl font-bold mb-2">Bestellung erfolgreich!</h2>
                <p className="text-muted-foreground mb-8">
                  Vielen Dank für Ihren Einkauf. Sie erhalten in Kürze eine Bestätigungsmail.
                </p>
                <Link href="/">
                  <Button className="h-12 bg-primary hover:bg-primary/90 text-white font-semibold">
                    Zur Startseite
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-secondary/50 p-6 rounded-lg">
              <h3 className="text-lg font-bold mb-6">Bestellübersicht</h3>

              <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                {cart.items.map((item) => (
                  <div key={`${item.id}-${item.variant}-${item.color}`} className="flex justify-between text-sm">
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-muted-foreground">Menge: {item.quantity}</p>
                    </div>
                    <p className="font-semibold">€{(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>

              <div className="border-t space-y-3 pt-6">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal:</span>
                  <span>€{cart.total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Versand:</span>
                  <span className={shippingCost === 0 ? "text-green-600 font-semibold" : ""}>
                    {shippingCost === 0 ? "Kostenlos" : `€${shippingCost.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t pt-3">
                  <span>Gesamt:</span>
                  <span className="text-primary">€{totalPrice.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
