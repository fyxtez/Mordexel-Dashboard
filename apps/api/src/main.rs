mod dto;
mod routes;
mod analytics;
mod state;

use axum::{routing::get, Router};
use std::{net::SocketAddr, sync::Arc};
use tower_http::cors::{Any, CorsLayer};

use crate::{analytics::{trades_loader::{create_clean_messages, get_telegram_export, trades::build_trade_records}, types::TradeRecord}, state::AppState};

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

    println!("loaded {} trades", trades_all.len());

    let state = AppState {
        trades: Arc::new(trades_all),
    };

    let cors = CorsLayer::new()
        .allow_origin(Any)
        .allow_methods(Any)
        .allow_headers(Any);

  let app = Router::new()
        .route("/health", get(routes::health))
        .route("/api/overview", get(routes::get_overview))
        .with_state(state)
        .layer(cors);

    let addr = SocketAddr::from(([127, 0, 0, 1], 8080));

    println!("API running on http://{}", addr);

    let listener = tokio::net::TcpListener::bind(addr)
        .await
        .expect("failed to bind TCP listener");

    axum::serve(listener, app)
        .await
        .expect("server error");
}
