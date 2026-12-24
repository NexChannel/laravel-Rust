import { Link, useForm } from "@inertiajs/react";

type Product = {
    id: number;
    name: string;
    sku: string;
    category: string;
    price: number;
    stock: number;
    description: string | null;
};

export default function Edit({ product }: { product: Product }) {
    const { data, setData, put, processing, errors } = useForm({
        name: product.name,
        category: product.category,
        price: product.price,
        stock: product.stock,
        description: product.description ?? "",
    });

    return (
        <div className="mx-auto max-w-xl p-6">
            <h1 className="mb-4 text-2xl font-bold">Ubah Produk</h1>
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    put(`/products/${product.id}`);
                }}
                className="space-y-3"
            >
                <div>
                    <label>SKU</label>
                    <p className="w-full border bg-gray-100 p-2">
                        {product.sku}
                    </p>
                </div>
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
                        Simpan Perubahan
                    </button>
                    <Link href="/products">Batal</Link>
                </div>
            </form>
        </div>
    );
}
