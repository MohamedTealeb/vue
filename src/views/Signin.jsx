import { defineComponent } from "vue";

export default defineComponent({
    setup(){
        return ()=>(

            <div className="text-center mt-20 min-h-screen flex flex-col justify-center ">
                <h1 className="text-4xl font-bold text-green-600">Signin Page</h1>
                <p className="mt-4 text-gray-700">This is your Signin page.</p>
            </div>





        )
    }
})