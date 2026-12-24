use laravel::model::model;
use laravel::time::Timestamp;

#[model]
pub struct Product {
    pub id: i64,
    pub name: String,
    pub sku: String,
    pub category: String,
    #[default]
    pub price: i64,
    #[default]
    pub stock: i64,
    pub description: Option<String>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}