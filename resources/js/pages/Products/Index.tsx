import { Link, router } from "@inertiajs/react";

type Product = {
    id: number;
    name: string;
    sku: string;
    category: string;
    price: number;
    stock: number;
};

export default function Index({ products }: { products: Product[] }) {
    const hapus = (id: number) => {
        if (confirm("Hapus produk ini?")) {
            router.delete(`/products/${id}`);
        }
    };

    return (
        <div className="mx-auto max-w-5xl p-6">
            <div className="mb-4 flex items-center justify-between">
                <h1 className="text-2xl font-bold">Inventaris Toko</h1>
                <Link
                    href="/products/create"
                    className="rounded bg-blue-600 px-4 py-2 text-white"
                >
                    Tambah Produk
                </Link>
                <button
                    onClick={() => router.post("/logout")}
                    className="text-gray-600"
                >
                    Keluar
                </button>
            </div>

            <table className="w-full border text-left">
                <thead className="bg-gray-100">
                    <tr>
                        <th className="p-2">SKU</th>
                        <th className="p-2">Nama</th>
                        <th className="p-2">Kategori</th>
                        <th className="p-2">Harga</th>
                        <th className="p-2">Stok</th>
                        <th className="p-2">Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((p) => (
                        <tr key={p.id} className="border-t">
                            <td className="p-2">{p.sku}</td>
                            <td className="p-2">{p.name}</td>
                            <td className="p-2">{p.category}</td>
                            <td className="p-2">
                                Rp {p.price.toLocaleString("id-ID")}
                            </td>
                            <td className="p-2">{p.stock}</td>
                            <td className="space-x-3 p-2">
                                <Link
                                    href={`/products/${p.id}/edit`}
                                    className="text-blue-600"
                                >
                                    Ubah
                                </Link>
                                <button
                                    onClick={() => hapus(p.id)}
                                    className="text-red-600"
                                >
                                    Hapus
                                </button>
                            </td>
                        </tr>
                    ))}
                    {products.length === 0 && (
                        <tr>
                            <td
                                colSpan={6}
                                className="p-4 text-center text-gray-500"
                            >
                                Belum ada produk.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
