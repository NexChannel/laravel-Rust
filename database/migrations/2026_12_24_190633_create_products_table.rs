use laravel::db::Transaction;

pub async fn migrate(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("products", |table| {
            table.id();
            table.string("name");
            table.string("sku").unique();
            table.string("category");
            table.integer("price").default(0);
            table.integer("stock").default(0);
            table.text("description").nullable();
            table.timestamps();
        })
        .await
}