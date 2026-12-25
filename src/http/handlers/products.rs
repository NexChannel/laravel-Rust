use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;
use laravel::validation::Valid;

use crate::models::Product;

#[laravel::input(fills = Product)]
#[validate(authenticated)]
pub struct StoreProduct {
    #[validate(required, max_length(255))]
    pub name: String,
    #[validate(required, max_length(255), unique(Product::sku))]
    pub sku: String,
    #[validate(required, max_length(255))]
    pub category: String,
    pub price: i64,
    pub stock: i64,
    pub description: Option<String>,
}

#[laravel::input(fills = Product)]
#[validate(authenticated)]
pub struct EditProduct {
    #[validate(required, max_length(255))]
    pub name: String,
    #[validate(required, max_length(255))]
    pub category: String,
    pub price: i64,
    pub stock: i64,
    pub description: Option<String>,
}
#[laravel::auth::page(home)]
pub async fn index() -> laravel::Result<Page> {
    let products = Product::query()
        .order_by(Product::created_at.desc())
        .get()
        .await?;

    Ok(inertia::render("Products/Index", props! { products }))
}

pub async fn create() -> Page {
    inertia::render("Products/Create", props! {})
}

pub async fn store(Valid(input): Valid<StoreProduct>) -> laravel::Result<Redirect> {
    create!(Product { ..input }).await?;
    Ok(redirect!(index))
}

pub async fn edit(product: Product) -> Page {
    inertia::render("Products/Edit", props! { product })
}

pub async fn update(
    mut product: Product,
    Valid(input): Valid<EditProduct>,
) -> laravel::Result<Redirect> {
    update!(product { ..input }).await?;
    Ok(redirect!(index))
}

pub async fn destroy(product: Product) -> laravel::Result<Redirect> {
    product.delete().await?;
    Ok(redirect!(index))
}