import { Facebook, Instagram, MessageCircle, Mail, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-50 text-gray-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-12 h-12 bg-orange-500 rounded flex items-center justify-center">
                <span className="text-white font-bold text-xl">CJ</span>
              </div>
              <div>
                <div className="text-xl font-bold">CUSTOM</div>
                <div className="text-orange-500 font-bold">JERSEY</div>
              </div>
            </div>
            <div className="text-sm text-gray-600 space-y-1">
              <p>Shop No. 5 Hashangabad Road Opp. IPS School</p>
              <p>Bhopal 462026</p>
            </div>
          </div>

          {/* Other Pages */}
          <div>
            <h4 className="font-semibold mb-4">OTHER PAGES</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <a href="#" className="hover:text-orange-500 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition-colors">
                  Shipping Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition-colors">
                  Cancellation Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition-colors">
                  Refund and Returns Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition-colors">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition-colors">
                  Track Order
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4">SUPPORT</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <a href="#" className="hover:text-orange-500 transition-colors">
                  Contact / Submit Query
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition-colors">
                  Team / Club / Bulk Order
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition-colors">
                  Track Your Order Status
                </a>
              </li>
            </ul>
            <h5 className="font-semibold mt-6 mb-3">ABOUT US</h5>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <a href="#" className="hover:text-orange-500 transition-colors">
                  Company
                </a>
              </li>
            </ul>
          </div>

          {/* Popular Category */}
          <div>
            <h4 className="font-semibold mb-4">POPULAR CATEGORY</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href="#" className="hover:text-orange-500 transition-colors">
                  Football
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition-colors">
                  Cricket
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition-colors">
                  Riding Jersey
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition-colors">
                  Basketball
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition-colors">
                  E-Sports
                </a>
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-3 mb-4">
              <a
                href="#"
                className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center hover:bg-blue-700 transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-orange-600 rounded flex items-center justify-center hover:bg-orange-700 transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-green-600 rounded flex items-center justify-center hover:bg-green-700 transition-colors"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-orange-500">
                <Mail className="h-4 w-4" />
                <span>info@customjersey.in</span>
              </div>
              <div className="flex items-center gap-2 text-orange-500">
                <Phone className="h-4 w-4" />
                <span>+91 6262630505</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-top border-gray-200 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center">
          <div className="text-sm text-gray-500 mb-4 md:mb-0">Developed By Brandgraphers</div>
          <div className="flex gap-2">
            <img src="/visa-logo.png" alt="Visa" className="h-6" />
            <img src="/mastercard-logo.png" alt="Mastercard" className="h-6" />
            <img src="/paypal-logo.png" alt="PayPal" className="h-6" />
            <img src="/amex-logo.png" alt="American Express" className="h-6" />
            <img src="/rupay-logo.png" alt="RuPay" className="h-6" />
            <img src="/upi-logo.png" alt="UPI" className="h-6" />
          </div>
        </div>
      </div>
    </footer>
  )
}
