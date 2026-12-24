use laravel::prelude::*;

use crate::http::handlers::products;

pub fn routes(route: &mut Router) {
    route.redirect("/", "/products");

    route.get("/products", products::index);
    route.get("/products/create", products::create);
    route.post("/products", products::store);
    route.get("/products/{product}/edit", products::edit);
    route.put("/products/{product}", products::update);
    route.delete("/products/{product}", products::destroy);
}