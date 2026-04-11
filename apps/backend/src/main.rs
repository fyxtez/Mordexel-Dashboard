mod analytics;
mod dto;
mod routes;
mod state;

use axum::{routing::get, Router};
use std::{net::SocketAddr, sync::Arc};
use tower_http::cors::{Any, CorsLayer};

use crate::{
    analytics::{
        trades_loader::{create_clean_messages, get_telegram_export, trades::build_trade_records},
        types::TradeRecord,
    },
    state::AppState,
};

#[tokio::main]
async fn main() {
    let telegram_export = match get_telegram_export() {
        Ok(export) => export,
        Err(err) => {
            eprintln!("failed to load telegram export: {err}");
            std::process::exit(1);
        }
    };

    let clean_messages = create_clean_messages(telegram_export);
    let trades_all: Vec<TradeRecord> = build_trade_records(&clean_messages);

    // TODO: Current business filtering.
    let trades_30m: Vec<TradeRecord> = trades_all
        .into_iter()
        .filter(|t| t.timeframe == "30m")
        .collect();

    println!("loaded {} 30m trades", trades_30m.len());

    let state = AppState {
        trades: Arc::new(trades_30m),
    };

    let cors = CorsLayer::new()
        .allow_origin(Any)
        .allow_methods(Any)
        .allow_headers(Any);

    let app = Router::new()
        .route("/health", get(routes::health))
        .route("/api/overview", get(routes::get_overview))
        .route("/api/trades", get(routes::get_trades))
        .with_state(state)
        .layer(cors);

    let addr = SocketAddr::from(([127, 0, 0, 1], 8080));

    println!("API running on http://{}", addr);

    let listener = tokio::net::TcpListener::bind(addr)
        .await
        .expect("failed to bind TCP listener");

    axum::serve(listener, app).await.expect("server error");
}
