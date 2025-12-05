import { defineComponent } from 'vue'
import { RouterView, RouterLink } from 'vue-router'

export default defineComponent({
  setup() {
    return () => (
      <div className="min-h-screen bg-white">
        {/* Navigation */}
        <nav className="bg-white shadow-md sticky top-0 z-50">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center py-4">
              <RouterLink to="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                MT
              </RouterLink>
              <div className="flex gap-6 items-center">
                <RouterLink 
                  to="/" 
                  className="text-gray-700 hover:text-purple-600 font-medium transition-colors"
                >
                  Home
                </RouterLink>
                <RouterLink 
                  to="/about" 
                  className="text-gray-700 hover:text-purple-600 font-medium transition-colors"
                >
                  About
                </RouterLink>
                <RouterLink to="/signin">

                <button className="bg-gradient-to-r from-blue-600 cursor-pointer to-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition-all">
                  Sign In
                </button>
                </RouterLink>
                <RouterLink to="/login">

                <button className="bg-gradient-to-r cursor-pointer from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition-all">
                  Login
                </button>
             </RouterLink>
              </div>
            </div>
          </div>
        </nav>

        <main>
          <RouterView />
        </main>

        {/* Footer */}
        <footer className="bg-gray-900 text-gray-300 py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <h3 className="text-white text-xl font-bold mb-4">MT</h3>
                <p className="text-gray-400">
                  Building the future of web applications
                </p>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-4">Product</h4>
                <ul className="space-y-2">
                  <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-4">Company</h4>
                <ul className="space-y-2">
                  <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-4">Connect</h4>
                <ul className="space-y-2">
                  <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">GitHub</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
              <p>&copy; 2024 YourApp. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    )
  },
})
