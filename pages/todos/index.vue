<script setup>
const BASE_URL = 'https://687b9305b4bc7cfbda865788.mockapi.io'

const todos = ref([])
const todoText = ref('')

const loadTodo = async () => {
    const { data } = await useFetch(`${BASE_URL}/todos`)
    todos.value = data.value
}

const addTodo = async () => {
    try{
        await useFetch(`${BASE_URL}/todos`,{
            method: 'post',
            body: {
                name: todoText.value,
                status: 'Pending'   
            }
        })
        todoText.value = '' 
        await loadTodo()
    }catch (error){
        console.log('error',error)
    }
}

const editTodo = async (todoId, todoData) =>{
    try{
        await useFetch(`${BASE_URL}/todos/${todoId}`,{
            method: 'put',
            body: {
                status: todoData.status
            }
        })
        await loadTodo()
    }catch (error){
        console.log('error',error)
    }
}


loadTodo()
</script>

<template>
    <div class="min-h-screen bg-gray-50 py-8">
        <div class="max-w-4xl mx-auto px-4">
            <div class="text-center mb-8">
                <h1 class="text-3xl font-bold text-gray-900 mb-2">Todo List</h1>  
            </div>

            <div class="bg-white rounded-lg shadow-md p-6 mb-8">
                <div class="flex gap-4">
                    <div class="flex-1">
                        <input 
                            v-model="todoText" 
                            type="text" 
                            placeholder="เพิ่มงานใหม่..."
                            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            @keyup.enter="addTodo()"
                        >
                    </div>
                    <button 
                        @click="addTodo()"
                        :disabled="!todoText.trim()"
                        class="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                        >เพิ่ม
                    </button>
                </div>
            </div>
            <div class="bg-white rounded-lg shadow-md">
                <div class="p-6 border-b border-gray-200">
                    <h2 class="text-xl font-semibold text-gray-900">รายการงาน ({{ todos.length }})</h2>
                </div>
                
                <div v-if="todos.length === 0" class="p-8 text-center">
                    
                </div>

                <ul v-else class="divide-y divide-gray-200">
                    <li v-for="todo in todos" :key="todo.id" class="p-6 hover:bg-gray-50 transition-colors duration-150">
                        <div class="flex items-center justify-between">
                            <div class="flex-1 min-w-0">
                                <h3 class="text-lg font-medium text-gray-900 truncate">{{ todo.name }}</h3>
                            </div>
                            
                            <div class="flex items-center gap-3 ml-4">
                                <select
                                    v-model="todo.status"
                                    disabled
                                    class="px-3 py-2 text-sm bg-transparent border-none cursor-default"
                                    style="appearance: none; -webkit-appearance: none; -moz-appearance: none; pointer-events: none;"
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="Doing">Doing</option>
                                    <option value="Done">Done</option>
                                </select>
                                
                                <NuxtLink 
                                    :to="`/todos/${todo.id}`"
                                    class="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-1000 bg-yellow-300 rounded-md hover:bg-yellow-200 focus:outline-none "
                                >
                                    แก้ไข
                                </NuxtLink>
                            </div>
                        </div>
                    </li>
                </ul>
            </div>
                <NuxtLink to="http://localhost:3000/"  class="mt-10 items-center justify-center gap-2 bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200">
                 กลับ
                </NuxtLink>
        </div>

    </div>
    
</template>