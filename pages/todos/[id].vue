<script setup>
const route = useRoute()
const router = useRouter()

const todoId = route.params.id
const BASE_URL = 'https://687b9305b4bc7cfbda865788.mockapi.io'

const todo = ref({
  name: '',
  status: 'Pending'
})
const isLoading = ref(true)
const isSaving = ref(false)
const error = ref(null)

const loadTodo = async () => {
  try {
    const { data } = await useFetch(`${BASE_URL}/todos/${todoId}`)
    if (data.value) {
      todo.value = data.value
    } else {
      error.value = 'ไม่พบข้อมูล'
    }
  } catch (e) {
    error.value = 'เกิดข้อผิดพลาดในการดึงข้อมูล'
  } finally {
    isLoading.value = false
  }
}

const saveTodo = async () => {
  if (!todo.value.name.trim()) {
    error.value = 'กรุณาใส่ชื่องาน'
    return
  }
  
  isSaving.value = true
  error.value = null
  
  try {
    await useFetch(`${BASE_URL}/todos/${todoId}`, {
      method: 'put',
      body: {
        name: todo.value.name,
        status: todo.value.status
      }
    })
    router.push('/')
  } catch (err) {
    error.value = 'เกิดข้อผิดพลาดในการบันทึกข้อมูล'
    console.log('Error saving todo:', err)
  } finally {
    isSaving.value = false
  }
}

const deleteTodo = async () => {
  if (!confirm('คุณแน่ใจหรือไม่ที่จะลบรายการนี้?')) return
  
  try {
    await useFetch(`${BASE_URL}/todos/${todoId}`, {
      method: 'delete'
    })
    router.push('/')
  } catch (err) {
    error.value = 'เกิดข้อผิดพลาดในการลบข้อมูล'
    console.log('Error deleting todo:', err)
  }
}

const goBack = () => {
  router.push('/todos') 
}


onMounted(loadTodo)
</script>

<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="max-w-2xl mx-auto px-4">

      <div class="flex items-center gap-4 mb-8">
        <button 
    @click="goBack"
    class="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors duration-200"
  >
    กลับ
  </button>
        <h1 class="text-3xl font-bold text-gray-900">แก้ไขงาน</h1>
      </div>

  
      <div class="bg-white rounded-lg shadow-lg overflow-hidden">

        <div class="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4">
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-semibold text-white">รายละเอียดงาน</h2>
            <span class="text-blue-100 text-sm font-mono">{{ todoId }}</span>
          </div>
        </div>

        <div v-if="isLoading" class="p-8">
          <div class="flex items-center justify-center">
            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span class="ml-3 text-gray-600">กำลังโหลดข้อมูล...</span>
          </div>
        </div>
        
        <div v-else-if="error" class="p-8">
          <div class="bg-red-50 border border-red-200 rounded-lg p-4">
            <div class="flex items-center">
              <span class="text-red-800 font-medium">{{ error }}</span>
            </div>
          </div>
        </div>

        <form v-else @submit.prevent="saveTodo" class="p-6 space-y-6">
          <div>
            <label for="name" class="block text-sm font-medium text-gray-700 mb-2">
              ชื่อ
              <span class="text-red-500">*</span>
            </label>
            <input
              v-model="todo.name"
              id="name"
              type="text"
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
              placeholder=""
            />
          </div>

          <div>
            <label for="status" class="block text-sm font-medium text-gray-700 mb-2">
              สถานะ
            </label>
            <div class="relative">
              <select
                v-model="todo.status"
                id="status"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white transition-colors duration-200"
              >
                <option value="Pending">Pending </option>
                <option value="Doing">Doing </option>
                <option value="Done">Done </option>
              </select>
              <svg class="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </div>
          </div>
           
          <div class="flex gap-3 pt-4">
            <button
              type="submit"
              :disabled="isSaving || !todo.name.trim()"
              class="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              {{ isSaving ? 'กำลังบันทึก' : 'บันทึก' }}
            </button>
            
            <button
              type="button"
              @click="deleteTodo"
              class="flex items-center justify-center gap-2 bg-red-600 text-white py-3 px-4 rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-all duration-200"
            >
              ลบ
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>