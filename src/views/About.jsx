import { defineComponent } from 'vue'

export default defineComponent({
  setup() {
    return () => (
      <div className="text-center mt-20">
        <h1 className="text-4xl font-bold text-green-600">About Page</h1>
        <p className="mt-4 text-gray-700">This is your About page.</p>
      </div>
    )
  },
})
