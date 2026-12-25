import { Link, useForm } from "@inertiajs/react";

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    return (
        <div className="mx-auto mt-24 max-w-sm p-6">
            <h1 className="mb-6 text-2xl font-bold">Daftar</h1>
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    post("/register");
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
                    <label>Email</label>
                    <input
                        type="email"
                        className="w-full border p-2"
                        value={data.email}
                        onChange={(e) => setData("email", e.target.value)}
                    />
                    {errors.email && (
                        <p className="text-sm text-red-600">{errors.email}</p>
                    )}
                </div>
                <div>
                    <label>Password</label>
                    <input
                        type="password"
                        className="w-full border p-2"
                        value={data.password}
                        onChange={(e) => setData("password", e.target.value)}
                    />
                    {errors.password && (
                        <p className="text-sm text-red-600">
                            {errors.password}
                        </p>
                    )}
                </div>
                <div>
                    <label>Ulangi Password</label>
                    <input
                        type="password"
                        className="w-full border p-2"
                        value={data.password_confirmation}
                        onChange={(e) =>
                            setData("password_confirmation", e.target.value)
                        }
                    />
                </div>
                <button
                    disabled={processing}
                    className="w-full rounded bg-blue-600 px-4 py-2 text-white"
                >
                    Daftar
                </button>
            </form>
            <p className="mt-4 text-sm">
                Sudah punya akun?{" "}
                <Link href="/" className="text-blue-600">
                    Masuk
                </Link>
            </p>
        </div>
    );
}
