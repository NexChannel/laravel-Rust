use laravel::auth::{Authenticate, RedirectIfAuthenticated};
use laravel::prelude::*;

use crate::http::handlers::{authentication, products};

pub fn routes(route: &mut Router) {
    // Hanya untuk tamu: halaman utama = form login
    route.middleware(RedirectIfAuthenticated).group(|route| {
        route.get("/", authentication::show_login);
        route.post("/login", authentication::login);
        route.get("/register", authentication::show_register);
        route.post("/register", authentication::register);
    });

    // Hanya untuk yang sudah login
    route.middleware(Authenticate).group(|route| {
        route.post("/logout", authentication::logout);

        route.get("/products", products::index);
        route.get("/products/create", products::create);
        route.post("/products", products::store);
        route.get("/products/{product}/edit", products::edit);
        route.put("/products/{product}", products::update);
        route.delete("/products/{product}", products::destroy);
    });
}