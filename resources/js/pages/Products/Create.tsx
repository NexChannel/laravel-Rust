import { Link, useForm } from "@inertiajs/react";

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        name: "",
        sku: "",
        category: "",
        price: 0,
        stock: 0,
        description: "",
    });

    return (
        <div className="mx-auto max-w-xl p-6">
            <h1 className="mb-4 text-2xl font-bold">Tambah Produk</h1>
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    post("/products");
                }}
                className="space-y-3"
            >
                <div>
                    <label>Nama</label>
                    <input
                        className="w-full border p-2"
                        value={data.name}
                        onChange={(e) => setData("name", e.target.value)}
                    />
                    {errors.name && (
                        <p className="text-sm text-red-600">{errors.name}</p>
                    )}
                </div>
                <div>
                    <label>SKU</label>
                    <input
                        className="w-full border p-2"
                        value={data.sku}
                        onChange={(e) => setData("sku", e.target.value)}
                    />
                    {errors.sku && (
                        <p className="text-sm text-red-600">{errors.sku}</p>
                    )}
                </div>
                <div>
                    <label>Kategori</label>
                    <input
                        className="w-full border p-2"
                        value={data.category}
                        onChange={(e) => setData("category", e.target.value)}
                    />
                    {errors.category && (
                        <p className="text-sm text-red-600">
                            {errors.category}
                        </p>
                    )}
                </div>
                <div>
                    <label>Harga (Rp)</label>
                    <input
                        type="number"
                        className="w-full border p-2"
                        value={data.price}
                        onChange={(e) =>
                            setData("price", e.target.valueAsNumber || 0)
                        }
                    />
                </div>
                <div>
                    <label>Stok</label>
                    <input
                        type="number"
                        className="w-full border p-2"
                        value={data.stock}
                        onChange={(e) =>
                            setData("stock", e.target.valueAsNumber || 0)
                        }
                    />
                </div>
                <div>
                    <label>Deskripsi</label>
                    <textarea
                        className="w-full border p-2"
                        value={data.description}
                        onChange={(e) => setData("description", e.target.value)}
                    />
                </div>
                <div className="space-x-3">
                    <button
                        disabled={processing}
                        className="rounded bg-blue-600 px-4 py-2 text-white"
                    >
                        Simpan
                    </button>
                    <Link href="/products">Batal</Link>
                </div>
            </form>
        </div>
    );
}
