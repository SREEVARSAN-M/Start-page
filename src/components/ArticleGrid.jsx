const products = [
  { title: 'PRODUCTION', price: 'Text' },
  { title: 'SHUTTER SPEED', price: 'Text' },
  { title: 'REVERB', price: 'Text' },
  { title: 'DECONSTRUCTED', price: 'Text' },
]

function ArticleGrid() {
  return (
    <section className="bg-gray-100 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {products.map((item, i) => (
            <div key={i} className="bg-white shadow-sm">
              <div className="h-72 bg-gray-200"></div>

              <div className="py-6 text-center">
                <p className="font-bold italic">{item.title}</p>
                <p className="mt-2 text-sm">{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ArticleGrid
