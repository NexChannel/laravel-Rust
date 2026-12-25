import { Link, useForm } from "@inertiajs/react";

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: "",
        password: "",
        remember: false,
    });

    return (
        <div className="mx-auto mt-24 max-w-sm p-6">
            <h1 className="mb-6 text-2xl font-bold">Masuk</h1>
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    post("/login");
                }}
                className="space-y-3"
            >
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
                <label className="flex items-center gap-2">
                    <input
                        type="checkbox"
                        checked={data.remember}
                        onChange={(e) => setData("remember", e.target.checked)}
                    />
                    Ingat saya
                </label>
                <button
                    disabled={processing}
                    className="w-full rounded bg-blue-600 px-4 py-2 text-white"
                >
                    Masuk
                </button>
            </form>
            <p className="mt-4 text-sm">
                Belum punya akun?{" "}
                <Link href="/register" className="text-blue-600">
                    Daftar
                </Link>
            </p>
        </div>
    );
}
