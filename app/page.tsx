import { supabase } from '../lib/supabase'
import { revalidatePath } from 'next/cache'

export default async function Home() {
  // 1. Mengambil data dari Supabase
  const { data, error } = await supabase
    .from('test_data')
    .select('*')
    .order('id', { ascending: false })

  // 2. Fungsi untuk mengirim data
  async function tambahData(formData: FormData) {
    'use server'
    const namaBaru = formData.get('nama_baru')
    
    if (!namaBaru) return

    const { error } = await supabase
      .from('test_data')
      .insert([{ name: namaBaru }])

    if (!error) {
      revalidatePath('/')
    } else {
      console.error("Gagal menyimpan:", error.message)
    }
  }

  if (error) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <div className="bg-red-50 text-red-600 p-4 rounded-lg border border-red-200">
          Error: {error.message}
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Supabase & Vercel
          </h1>
          <p className="mt-2 text-gray-600">
            Koneksi berhasil! Silakan coba fitur input di bawah ini.
          </p>
        </div>

        {/* Form Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Tambah Data Baru</h2>
          <form action={tambahData} className="flex flex-col sm:flex-row gap-3">
            <input 
              type="text" 
              name="nama_baru" 
              placeholder="Ketik sesuatu di sini..." 
              required
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-400 transition-shadow"
            />
            <button 
              type="submit" 
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Kirim
            </button>
          </form>
        </div>

        {/* List Section */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Daftar Data:</h2>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            {data.length === 0 ? (
              <p className="p-8 text-center text-gray-500 italic">Belum ada data yang ditambahkan.</p>
            ) : (
              <ul className="divide-y divide-gray-200">
                {data.map((item) => (
                  <li 
                    key={item.id} 
                    className="px-6 py-4 text-gray-800 hover:bg-gray-50 transition-colors flex items-center justify-between"
                  >
                    <span>{item.name}</span>
                    <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full border border-gray-200">
                      ID: {item.id}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

      </div>
    </main>
  )
}