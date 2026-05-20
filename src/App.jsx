import { useState } from 'react'

const mockAddresses = [
  '1234 Main St, Las Vegas, NV 89101',
  '5678 Spring Mountain Rd, Las Vegas, NV 89146',
  '9101 W Flamingo Rd, Las Vegas, NV 89147',
]

function App() {
  const [images, setImages] = useState([])
  const [addresses, setAddresses] = useState([])
  const [copiedIndex, setCopiedIndex] = useState(null)
  const [copiedAll, setCopiedAll] = useState(false)

  const handleUpload = (e) => {
    const files = Array.from(e.target.files)

    const previews = files.map((file) => ({
      file,
      url: URL.createObjectURL(file),
    }))

    setImages((prev) => [...prev, ...previews])
  }

  const extractAddresses = () => {
    setAddresses(mockAddresses)
  }

  const updateAddress = (index, value) => {
    const updated = [...addresses]
    updated[index] = value
    setAddresses(updated)
  }

  const deleteAddress = (index) => {
    setAddresses(addresses.filter((_, i) => i !== index))
  }

  const copyAddress = async (address, index) => {
    await navigator.clipboard.writeText(address)

    setCopiedIndex(index)

    setTimeout(() => {
      setCopiedIndex(null)
    }, 1200)
  }

  const copyAll = async () => {
    await navigator.clipboard.writeText(addresses.join('\n'))

    setCopiedAll(true)

    setTimeout(() => {
      setCopiedAll(false)
    }, 1200)
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-5">
      <div className="mx-auto max-w-md">
        <h1 className="text-2xl font-bold text-gray-900">
          FlexMap
        </h1>

        <p className="mt-1 text-sm text-gray-600">
          Upload screenshots and extract ordered delivery addresses.
        </p>

        <label className="mt-5 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-white p-6 text-center shadow-sm">
          <span className="text-sm font-semibold text-gray-700">
            Upload Screenshots
          </span>
          <span className="mt-1 text-xs text-gray-500">
            Multiple images supported
          </span>

          <input
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleUpload}
          />
        </label>

        {images.length > 0 && (
          <div className="mt-5">
            <h2 className="mb-2 text-sm font-semibold text-gray-700">
              Preview
            </h2>

            <div className="grid grid-cols-2 gap-3">
              {images.map((img, index) => (
                <img
                  key={index}
                  src={img.url}
                  alt="Uploaded preview"
                  className="h-40 w-full rounded-xl object-cover shadow-sm"
                />
              ))}
            </div>

            <button
              onClick={extractAddresses}
              className="mt-5 w-full rounded-xl bg-black py-3 text-sm font-semibold text-white active:scale-[0.98]"
            >
              Extract Addresses
            </button>

            <button
              onClick={() => setImages([])}
              className="mt-3 w-full rounded-xl bg-gray-200 py-3 text-sm font-semibold text-gray-800"
            >
              Clear Screenshots
            </button>
          </div>
        )}

        {addresses.length > 0 && (
          <div className="mt-6">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-gray-700">
                Extracted Addresses
              </h2>

              <button
                onClick={copyAll}
                className="rounded-lg bg-gray-900 px-3 py-2 text-xs font-semibold text-white active:scale-[0.98]"
              >
                {copiedAll ? 'Copied' : 'Copy All'}
              </button>
            </div>

            <div className="space-y-3">
              {addresses.map((address, index) => (
                <div
                  key={index}
                  className="rounded-2xl bg-white p-3 shadow-sm"
                >
                  <div className="mb-2 text-xs font-semibold text-gray-500">
                    Stop {index + 1}
                  </div>

                  <textarea
                    value={address}
                    onChange={(e) => updateAddress(index, e.target.value)}
                    className="min-h-16 w-full resize-none rounded-xl border border-gray-200 p-3 text-sm text-gray-900 outline-none focus:border-black"
                  />

                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <button
                      onClick={() => copyAddress(address, index)}
                      className="rounded-xl bg-gray-900 py-2 text-sm font-semibold text-white active:scale-[0.98]"
                    >
                      {copiedIndex === index ? 'Copied' : 'Copy'}
                    </button>

                    <button
                      onClick={() => deleteAddress(index)}
                      className="rounded-xl bg-red-100 py-2 text-sm font-semibold text-red-700 active:scale-[0.98]"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
